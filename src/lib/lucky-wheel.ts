/**
 * The spin wheel at /vong-quay, made to be filmed on a phone for our videos and then used by the
 * people who watch them. Every slice is equally likely and the page says what each slice gives, so
 * a filmed spin is the same spin a viewer gets.
 */
export const LUCKY_WHEEL_PATH = '/vong-quay';

export interface WheelVoucher {
  code: string;
  /** What the code opens in the app: the yearly plan at this price. */
  price: string;
}

export interface WheelSlice {
  id: string;
  label: string;
  /** A picture in public/thuc-don; a slice without one shows its label in large type. */
  image?: string;
  /** The headline once the wheel stops here. */
  won: string;
  voucher: WheelVoucher;
}

export interface WheelSet {
  title: string;
  intro: string;
  odds: string;
  /** Whether people may spin again. Only when every slice gives the same voucher. */
  respin: boolean;
  afterWin: string;
  slices: readonly WheelSlice[];
}

/** Rows of `promo_codes`. Both stop working at the end of WHEEL_DEADLINE. */
const YEAR_299: WheelVoucher = { code: 'QUAY299', price: '299.000đ' };
const YEAR_399: WheelVoucher = { code: 'QUAY399', price: '399.000đ' };

export const WHEEL_DEADLINE = '23:59 ngày 15/01/2027';

const dish = (id: string, label: string, inSentence = label.toLowerCase()): WheelSlice => ({
  id,
  label,
  image: `/thuc-don/${id}.webp`,
  won: `Trúng ${inSentence}!`,
  voucher: YEAR_299,
});

/** The wheel picks a dish; everyone who spins gets the same voucher. */
export const DISH_WHEEL: WheelSet = {
  title: 'Quay trúng món nào, ăn món đó',
  intro: 'Ai quay cũng có mã Nutree Premium 299.000đ cho cả năm.',
  odds: '8 món chia đều, quay ra ngẫu nhiên. Món nào cũng nhận cùng một mã.',
  respin: true,
  afterWin: 'Ăn xong nhớ chụp một tấm, Nutree ghi lại bữa đó cho bạn.',
  slices: [
    dish('pho-bo', 'Phở bò'),
    dish('com-tam', 'Cơm tấm'),
    dish('bun-bo', 'Bún bò'),
    dish('banh-mi', 'Bánh mì'),
    dish('mi-quang', 'Mì Quảng', 'mì Quảng'),
    dish('com-ga-xoi', 'Cơm gà xối mỡ'),
    dish('xoi-ga', 'Xôi gà'),
    dish('com-chien', 'Cơm chiên'),
  ],
};

const price = (id: string, label: string, voucher: WheelVoucher): WheelSlice => ({
  id,
  label,
  won: `Trúng voucher ${label}!`,
  voucher,
});

/** The wheel picks the voucher: six slices at 399k, two at 299k. */
export const VOUCHER_WHEEL: WheelSet = {
  title: 'Quay một vòng, nhận voucher Nutree',
  intro: 'Ô nào cũng trúng. Mỗi điện thoại quay một lần.',
  odds: '6 ô 399.000đ, 2 ô 299.000đ. Ô nào cũng có cơ hội như nhau.',
  respin: false,
  afterWin: 'Voucher này mở gói Premium cả năm trong app Nutree.',
  slices: [
    price('a', '299k', YEAR_299),
    price('b', '399k', YEAR_399),
    price('c', '399k', YEAR_399),
    price('d', '399k', YEAR_399),
    price('e', '299k', YEAR_299),
    price('f', '399k', YEAR_399),
    price('g', '399k', YEAR_399),
    price('h', '399k', YEAR_399),
  ],
};

/** The set the live page uses. */
export const LIVE_WHEEL = DISH_WHEEL;

export function wheelAppLink(code: string): string {
  return `https://nutree-ai.firebaseapp.com/promo?code=${code}&source=web_vongquay`;
}

/** An even pick from `count` slices. Values past the last full multiple are drawn again. */
export function pickSlice(
  count: number,
  draw: () => number = () => crypto.getRandomValues(new Uint32Array(1))[0]
): number {
  const limit = Math.floor(2 ** 32 / count) * count;
  let value = draw();
  while (value >= limit) value = draw();
  return value % count;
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
