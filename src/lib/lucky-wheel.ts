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
  /** A picture in public/thuc-don. */
  image: string;
  /** The headline once the wheel stops here. */
  won: string;
  voucher: WheelVoucher;
}

export interface WheelSet {
  title: string;
  intro: string;
  odds: string;
  afterWin: string;
  slices: readonly WheelSlice[];
}

/** A row of `promo_codes`. It stops working at the end of WHEEL_DEADLINE. */
const YEAR_299: WheelVoucher = { code: 'QUAY299', price: '299.000đ' };

export const WHEEL_DEADLINE = '23:59 ngày 15/01/2027';

const dish = (id: string, label: string, inSentence = label.toLowerCase()): WheelSlice => ({
  id,
  label,
  image: `/thuc-don/${id}.webp`,
  won: `Trúng ${inSentence}!`,
  voucher: YEAR_299,
});

/**
 * The wheel picks a dish; everyone who spins gets the same voucher. Keep it one voucher: a wheel that
 * decides who pays less is a chance-based promotion, which Vietnamese law treats separately.
 */
export const DISH_WHEEL: WheelSet = {
  title: 'Quay trúng món nào, ăn món đó',
  intro: 'Ai quay cũng có mã Nutree Premium 299.000đ cho cả năm.',
  odds: '8 món chia đều, quay ra ngẫu nhiên. Món nào cũng nhận cùng một mã.',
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

export function wheelAppLink(code: string): string {
  return `https://nutree-ai.firebaseapp.com/promo?code=${code}&source=web_vongquay`;
}

/** An even pick from `count` slices: equal shares of the 32-bit range, drawing again past the last. */
export function pickSlice(
  count: number,
  draw: () => number = () => crypto.getRandomValues(new Uint32Array(1))[0]
): number {
  const share = Math.floor(2 ** 32 / count);
  let index = count;
  while (index >= count) index = Math.floor(draw() / share);
  return index;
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
