import {
  MEAL_PLAN_EXAMPLE_KCAL,
  buildMealPlan,
  parseMealPlanKcal,
  type MealPlan,
} from './meal-plan';

/**
 * The menu page as people who tapped a link in our emails see it: the day first, then one button
 * into the app. `next.config.js` serves it at the menu page's own address when the link carries
 * `utm_source=email`; every other visitor, and Google, gets the full page.
 */
export const EMAIL_DAY_MENU_PATH = '/thuc-don-tu-email';

/** Days our emails link to. They are built with the site; any other level is built on first visit. */
export const EMAIL_DAY_MENU_KCALS = [
  1200, 1248, 1264, 1266, 1279, 1395, 1400, 1430, 1500, 1781, 1785, 1789, 1800, 1868, 2100,
] as const;

export const EMAIL_DAY_MENU_COPY = {
  title: (kcal: string) => `Một ngày ăn, ${kcal} kcal`,
  intro: 'Toàn món bán ngoài quán.',
  slots: { sang: 'Sáng', trua: 'Trưa', toi: 'Tối', them: 'Thêm' },
  next: {
    title: 'Đây mới là một ngày. Sáu ngày kia ăn gì?',
    text: 'Trong app, Nutree viết đủ 21 bữa cho cả tuần theo mục tiêu của bạn. Ngán món nào thì đổi món đó.',
    button: 'Mở app Nutree',
    note: 'Thực đơn cả tuần nằm trong gói Premium. Mở app là thấy giá.',
    /** Opens the plans in the app; without the app it leads to the store. */
    href: 'https://nutree-ai.firebaseapp.com/promo?source=email_web_thucdon',
  },
  limits:
    'Số kcal tính theo suất trong bài viết của Nutree. Tô ở quán bạn hay ăn có thể nhiều hơn hoặc ít hơn. Đây là một ngày ví dụ, không phải lời khuyên y tế.',
  fullPage: 'Đổi mức calo, xem nguồn từng món',
} as const;

/** The same servings as `meal-plan.ts`, said the way people order them, with a square picture. */
export const EMAIL_DAY_MENU_DISHES: Readonly<Record<string, { serving: string; image?: string }>> = {
  'xoi-trang': { serving: '1 phần 200 g' },
  'banh-mi': { serving: '1 ổ, không bơ', image: 'banh-mi' },
  'banh-bao': { serving: '1 cái 150 g', image: 'banh-bao' },
  'pho-bo': { serving: '1 tô 490 g', image: 'pho-bo' },
  'xoi-ga': { serving: '200 g xôi, 60 g gà xé, 10 g mỡ hành', image: 'xoi-ga' },
  'banh-mi-bo': { serving: '1 ổ, có thêm bơ hoặc sốt', image: 'banh-mi' },
  'com-chien': { serving: '1 chén 198 g', image: 'com-chien' },
  'banh-xeo': { serving: '1 cái cỡ vừa', image: 'banh-xeo' },
  'hu-tieu-heo': { serving: '1 tô', image: 'hu-tieu' },
  'bun-cha': { serving: '1 tô', image: 'bun-cha' },
  'hu-tieu-nv': { serving: '1 tô', image: 'hu-tieu' },
  'com-ga-uc': { serving: '200 g cơm trắng, 100 g ức gà bỏ da', image: 'com-ga-uc' },
  'bun-rieu-cua': { serving: '1 tô', image: 'bun-rieu' },
  'bun-thit-mang-di': { serving: '1 phần mang đi', image: 'bun-thit' },
  'mi-quang': { serving: '1 tô cỡ vừa', image: 'mi-quang' },
  'bun-rieu': { serving: '1 tô', image: 'bun-rieu' },
  'bun-bo': { serving: '1 tô giò heo cỡ vừa', image: 'bun-bo' },
  'com-ga-dui': { serving: '200 g cơm nấu mỡ, 100 g đùi gà cả da', image: 'com-ga' },
  'bun-thit-quan': { serving: '1 tô cỡ vừa ở quán', image: 'bun-thit' },
  'com-ga-xoi': { serving: '200 g cơm nấu mỡ, 100 g đùi gà chiên cả da', image: 'com-ga-xoi' },
  'com-tam': { serving: '200 g cơm, 100 g sườn nướng, 1 trứng ốp la', image: 'com-tam' },
  'ca-phe': { serving: '1 ly', image: 'ca-phe' },
  'trung-vit-lon': { serving: '1 quả 70 g', image: 'trung-vit-lon' },
};

/** The day for a level taken from the address; anything unusable shows the menu page's example day. */
export function emailDayMenu(rawKcal: string): MealPlan {
  const plan = buildMealPlan(parseMealPlanKcal(rawKcal) ?? MEAL_PLAN_EXAMPLE_KCAL);
  if (!plan) throw new Error(`No day for ${rawKcal} kcal`);
  return plan;
}
