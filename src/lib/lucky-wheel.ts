/**
 * The spin wheel at /vong-quay, made to be filmed on a phone for our videos and then used by the
 * people who watch them. Spin 1 always lands on the 399k yearly offer; spin 2 and later always land
 * on the 299k offer. Within each tier the dish is still an even pick, so a filmed spin matches what
 * a viewer gets for that spin number.
 */
export const LUCKY_WHEEL_PATH = '/vong-quay';

/**
 * One promo code per tier. Each must exist in the backend's `promo_codes` table, ending at
 * `WHEEL_DEADLINE`. Empty string = show a neutral fallback instead of a blank code box.
 */
export const SPIN_CODES: { readonly first: string; readonly second: string } = {
  first: 'QUAY399',
  second: 'QUAY299',
};

export type SpinTier = keyof typeof SPIN_CODES;

export interface WheelVoucher {
  code: string;
  /** What the code opens in the app: the yearly plan, at this store's price. */
  price: { readonly ios: string; readonly android: string };
  tier: SpinTier;
}

export interface WheelSlice {
  id: string;
  /** The dish name, for screen readers and analytics; the segment itself shows only the picture. */
  label: string;
  /** A picture in public/thuc-don. */
  image: string;
  /** The headline once the wheel stops here. */
  won: string;
  voucher: WheelVoucher;
}

export interface WheelSet {
  title: string;
  /** Optional line under the title; omit or leave empty to hide. */
  intro?: string;
  /** Optional line under the spin button; omit or leave empty to hide. */
  odds?: string;
  afterWin: string;
  slices: readonly WheelSlice[];
}

export const WHEEL_DEADLINE = '23:59 ngày 15/01/2027';

/** Shown in the result sheet when `SPIN_CODES` still has an empty placeholder. */
export const CODE_PENDING_MESSAGE = 'Mã đang được chuẩn bị. Quay lại sau nhé.';

/** localStorage key for how many times this browser has finished a spin. */
export const SPIN_COUNT_KEY = 'nutree_lucky_wheel_spin_count';

const YEAR_399: WheelVoucher = {
  code: SPIN_CODES.first,
  price: { ios: '399.000đ', android: '359.000đ' },
  tier: 'first',
};

const YEAR_299: WheelVoucher = {
  code: SPIN_CODES.second,
  price: { ios: '299.000đ', android: '269.000đ' },
  tier: 'second',
};

const dish = (
  id: string,
  label: string,
  voucher: WheelVoucher,
  inSentence = label.toLowerCase(),
): WheelSlice => ({
  id,
  label,
  image: `/thuc-don/${id}.webp`,
  won: `Trúng ${inSentence}!`,
  voucher,
});

/**
 * Four dishes for each yearly price. Spin logic picks a slice whose voucher matches the spin tier;
 * the dish within that tier is random.
 */
export const DISH_WHEEL: WheelSet = {
  title: 'Quay trúng món nào, ăn món đó',
  afterWin: 'Ăn xong nhớ chụp một tấm, Nutree ghi lại bữa đó cho bạn.',
  slices: [
    dish('pho-bo', 'Phở bò', YEAR_399),
    dish('com-tam', 'Cơm tấm', YEAR_299),
    dish('bun-bo', 'Bún bò', YEAR_399),
    dish('banh-mi', 'Bánh mì', YEAR_299),
    dish('mi-quang', 'Mì Quảng', YEAR_399, 'mì Quảng'),
    dish('com-ga-xoi', 'Cơm gà xối mỡ', YEAR_299),
    dish('xoi-ga', 'Xôi gà', YEAR_399),
    dish('com-chien', 'Cơm chiên', YEAR_299),
  ],
};

/** Google Play sells the same plans for less than the App Store, so the page names the phone's own price. */
export type WheelDevice = 'ios' | 'android' | 'other';

export function deviceFromUserAgent(userAgent: string): WheelDevice {
  if (/android/i.test(userAgent)) return 'android';
  return /iphone|ipad|ipod/i.test(userAgent) ? 'ios' : 'other';
}

/** The price to show, plus the other store's price when we can't tell which phone it will be. */
export function priceFor(voucher: WheelVoucher, device: WheelDevice): { price: string; note?: string } {
  if (device === 'android') return { price: voucher.price.android };
  if (device === 'ios') return { price: voucher.price.ios };
  return { price: voucher.price.ios, note: `Giá trên iPhone. Trên Android là ${voucher.price.android}.` };
}

export type WheelSource = 'web_vongquay' | 'email_tet_vongquay';

/** Visitors from our emails carry `utm_source=email`; the app counts them apart from everyone else. */
export function sourceFromSearch(search: string): WheelSource {
  return new URLSearchParams(search).get('utm_source') === 'email' ? 'email_tet_vongquay' : 'web_vongquay';
}

export function wheelAppLink(code: string, source: WheelSource = 'web_vongquay'): string {
  return `https://nutree-ai.firebaseapp.com/promo?code=${code}&source=${source}`;
}

/** Spin number 1 → first (399k); every later spin → second (299k). */
export function tierForSpinNumber(spinNumber: number): SpinTier {
  return spinNumber <= 1 ? 'first' : 'second';
}

export function readSpinCount(storage: Pick<Storage, 'getItem'> | null | undefined): number {
  if (!storage) return 0;
  try {
    const raw = storage.getItem(SPIN_COUNT_KEY);
    const n = raw == null ? 0 : Number.parseInt(raw, 10);
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

export function writeSpinCount(storage: Pick<Storage, 'setItem'> | null | undefined, count: number): void {
  if (!storage) return;
  try {
    storage.setItem(SPIN_COUNT_KEY, String(Math.max(0, Math.floor(count))));
  } catch {
    // Private mode / quota — in-memory state in the component still tracks this session.
  }
}

/** An even pick from `count` slices. */
export function pickSlice(count: number, random: () => number = Math.random): number {
  return Math.floor(random() * count);
}

/** Pick a slice index whose voucher matches `tier`. Falls back to any slice if none match. */
export function pickSliceForTier(
  slices: readonly WheelSlice[],
  tier: SpinTier,
  random: () => number = Math.random,
): number {
  const matching = slices
    .map((slice, index) => (slice.voucher.tier === tier ? index : -1))
    .filter((index) => index >= 0);
  if (matching.length === 0) return pickSlice(slices.length, random);
  return matching[pickSlice(matching.length, random)]!;
}

export const SPIN_MS = 5600;
const FULL_TURNS = 6;

/**
 * Where the wheel must stop, in clockwise degrees, so that slice `index` is under the pointer at
 * the top. `offset` from -1 to 1 moves the stop inside the slice, never onto its edge.
 */
export function stopAngle(from: number, index: number, count: number, offset: number): number {
  const sweep = 360 / count;
  const target = -index * sweep + offset * sweep * 0.36;
  const ahead = (((target - from) % 360) + 360) % 360;
  return from + FULL_TURNS * 360 + ahead;
}

export function angleAt(from: number, to: number, elapsed: number): number {
  const left = 1 - Math.min(1, Math.max(0, elapsed / SPIN_MS));
  return to - (to - from) * left ** 3.4;
}

export function sliceAt(angle: number, count: number): number {
  return ((Math.round(-angle / (360 / count)) % count) + count) % count;
}
