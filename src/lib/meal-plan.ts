/**
 * One-day Vietnamese meal plan. Every kcal figure is a serving the calorie posts already
 * publish (see each `post`). The page does not estimate a new recipe and does not call a model.
 *
 * A day is one breakfast, one lunch and one dinner. Cà phê sữa đá, trứng vịt lộn and one extra
 * main are added, alone or together, only when that set moves the sum closer to the target.
 * Each blog post contributes at most one serving, so two sizes of the same dish cannot both appear.
 *
 * Among plans with the same absolute gap, the shorter plan wins, then the plan whose lunch is
 * at least as large as dinner, then the plan whose ids come first in catalog order.
 */

export const MEAL_PLAN_PATH = '/thuc-don-giam-can';

/** Same adult daily range the macro calculator accepts. */
export const MEAL_PLAN_KCAL_MIN = 1000;
export const MEAL_PLAN_KCAL_MAX = 6000;

/** Worked example shown before the visitor types. Not a recommended intake. */
export const MEAL_PLAN_EXAMPLE_KCAL = 1500;

export type MealSlot = 'sang' | 'trua' | 'toi' | 'them';

export interface MealPlanDish {
  id: string;
  name: string;
  serving: string;
  kcal: number;
  /** Calorie post that publishes this serving. */
  post: string;
}

export interface PlannedMeal extends MealPlanDish {
  slot: MealSlot;
}

export interface MealPlan {
  target: number;
  meals: PlannedMeal[];
  total: number;
  /** `total - target`. Negative means the plan is under the target. */
  gap: number;
}

const XOI = '/blog/xoi-bao-nhieu-calo';
const BANH_MI = '/blog/banh-mi-thit-bao-nhieu-calo';
const BANH_BAO = '/blog/banh-bao-bao-nhieu-calo';
const PHO = '/blog/pho-bo-bao-nhieu-calo';
const COM_CHIEN = '/blog/com-chien-bao-nhieu-calo';
const BANH_XEO = '/blog/banh-xeo-bao-nhieu-calo';
const HU_TIEU = '/blog/hu-tieu-bao-nhieu-calo';
const BUN_CHA = '/blog/bun-cha-bao-nhieu-calo';
const COM_GA = '/blog/com-ga-bao-nhieu-calo';
const BUN_RIEU = '/blog/bun-rieu-bao-nhieu-calo';
const BUN_THIT = '/blog/bun-thit-nuong-bao-nhieu-calo';
const MI_QUANG = '/blog/mi-quang-bao-nhieu-calo';
const BUN_BO = '/blog/bun-bo-hue-bao-nhieu-calo';
const COM_TAM = '/blog/com-tam-bao-nhieu-calo';
const CA_PHE = '/blog/ca-phe-sua-da-bao-nhieu-calo';
const TRUNG = '/blog/trung-vit-lon-bao-nhieu-calo';

/** Breakfast servings. Xôi trắng is the table's 194 kcal, not the rounded “khoảng 200”. */
export const MEAL_PLAN_BREAKFASTS: readonly MealPlanDish[] = [
  { id: 'xoi-trang', name: 'Xôi trắng', serving: '200 g xôi', kcal: 194, post: XOI },
  { id: 'banh-mi', name: 'Bánh mì thịt', serving: 'ổ chưa bơ, khoảng 318 kcal trong bảng bài', kcal: 318, post: BANH_MI },
  { id: 'banh-bao', name: 'Bánh bao nhân thịt', serving: '150 g, Bảng thành phần thực phẩm Việt Nam', kcal: 329, post: BANH_BAO },
  { id: 'pho-bo', name: 'Phở bò', serving: '2 cup (490 g) theo USDA trong bài phở', kcal: 377, post: PHO },
  { id: 'xoi-ga', name: 'Xôi gà', serving: '200 g xôi, 60 g gà xé, 10 g mỡ hành', kcal: 384, post: XOI },
  { id: 'banh-mi-bo', name: 'Bánh mì thịt có bơ', serving: 'ổ có thêm bơ hoặc sốt, khoảng 408 kcal trong bảng bài', kcal: 408, post: BANH_MI },
];

/** Lunch and dinner share this list. A plan picks two different posts. */
export const MEAL_PLAN_MAINS: readonly MealPlanDish[] = [
  { id: 'com-chien', name: 'Cơm chiên', serving: '1 chén 198 g', kcal: 345, post: COM_CHIEN },
  { id: 'banh-xeo', name: 'Bánh xèo', serving: '1 cái cỡ vừa, mốc Long Châu trong bài', kcal: 350, post: BANH_XEO },
  { id: 'hu-tieu-heo', name: 'Hủ tiếu thịt heo', serving: '1 bát, mốc Pharmacity trong bài', kcal: 351, post: HU_TIEU },
  { id: 'bun-cha', name: 'Bún chả', serving: '1 tô, mốc Long Châu trong bài', kcal: 390, post: BUN_CHA },
  { id: 'hu-tieu-nv', name: 'Hủ tiếu Nam Vang', serving: '1 khẩu phần, mốc Pharmacity trong bài', kcal: 400, post: HU_TIEU },
  { id: 'com-ga-uc', name: 'Cơm gà luộc', serving: '200 g cơm trắng và 100 g ức gà luộc bỏ da', kcal: 411, post: COM_GA },
  { id: 'bun-rieu-cua', name: 'Bún riêu cua', serving: '1 tô, mốc 414 kcal trong bài', kcal: 414, post: BUN_RIEU },
  { id: 'bun-thit-mang-di', name: 'Bún thịt nướng', serving: 'phần mang đi, mốc Điện máy XANH trong bài', kcal: 451, post: BUN_THIT },
  { id: 'mi-quang', name: 'Mì Quảng tôm thịt', serving: 'tô cỡ vừa trong bài', kcal: 460, post: MI_QUANG },
  { id: 'bun-rieu', name: 'Bún riêu', serving: '1 tô, mốc 482 kcal trong bài', kcal: 482, post: BUN_RIEU },
  { id: 'bun-bo', name: 'Bún bò Huế', serving: 'bát bún bò giò heo cỡ vừa, Viện Dinh dưỡng', kcal: 524, post: BUN_BO },
  { id: 'com-ga-dui', name: 'Cơm gà đùi luộc', serving: '200 g cơm nấu mỡ và 100 g đùi gà luộc cả da', kcal: 528, post: COM_GA },
  { id: 'bun-thit-quan', name: 'Bún thịt nướng tô quán', serving: 'tô cỡ vừa ăn tại quán trong bài', kcal: 556, post: BUN_THIT },
  { id: 'com-ga-xoi', name: 'Cơm gà xối mỡ', serving: '200 g cơm nấu mỡ và 100 g đùi gà chiên cả da', kcal: 558, post: COM_GA },
  { id: 'com-tam', name: 'Cơm tấm sườn trứng', serving: '200 g cơm, 100 g sườn nướng, một quả trứng ốp la', kcal: 610, post: COM_TAM },
];

/** Optional additions. Coffee is 95 kcal; a 70 g balut is the post's 127 kcal. */
export const MEAL_PLAN_ADD_ONS: readonly MealPlanDish[] = [
  { id: 'ca-phe', name: 'Cà phê sữa đá', serving: '1 ly pha từ sữa đặc', kcal: 95, post: CA_PHE },
  { id: 'trung-vit-lon', name: 'Trứng vịt lộn', serving: '1 quả 70 g', kcal: 127, post: TRUNG },
];

const ADD_ON_SUBSETS: readonly (readonly MealPlanDish[])[] = [
  [],
  [MEAL_PLAN_ADD_ONS[0]],
  [MEAL_PLAN_ADD_ONS[1]],
  MEAL_PLAN_ADD_ONS,
];

function place(dish: MealPlanDish, slot: MealSlot): PlannedMeal {
  return { ...dish, slot };
}

function planKey(meals: readonly PlannedMeal[]): string {
  return meals.map((meal) => meal.id).join('\0');
}

interface Candidate {
  meals: PlannedMeal[];
  total: number;
  error: number;
  key: string;
}

function better(next: Candidate, current: Candidate): boolean {
  if (next.error !== current.error) return next.error < current.error;
  if (next.meals.length !== current.meals.length) return next.meals.length < current.meals.length;
  const nextLunch = next.meals.find((meal) => meal.slot === 'trua')!.kcal;
  const nextDinner = next.meals.find((meal) => meal.slot === 'toi')!.kcal;
  const currentLunch = current.meals.find((meal) => meal.slot === 'trua')!.kcal;
  const currentDinner = current.meals.find((meal) => meal.slot === 'toi')!.kcal;
  const nextHeavyDinner = nextLunch < nextDinner ? 1 : 0;
  const currentHeavyDinner = currentLunch < currentDinner ? 1 : 0;
  if (nextHeavyDinner !== currentHeavyDinner) return nextHeavyDinner < currentHeavyDinner;
  return next.key < current.key;
}

function consider(best: Candidate | null, meals: PlannedMeal[], target: number): Candidate | null {
  const posts = new Set(meals.map((meal) => meal.post));
  if (posts.size !== meals.length) return best;
  const total = meals.reduce((sum, meal) => sum + meal.kcal, 0);
  const next: Candidate = { meals, total, error: Math.abs(total - target), key: planKey(meals) };
  if (!best || better(next, best)) return next;
  return best;
}

export function mealPlanHref(kcal: number): string {
  return `${MEAL_PLAN_PATH}?kcal=${kcal}`;
}

/**
 * Closest catalog day for an integer target inside the accepted range.
 * Returns null for anything else, including decimals.
 */
export function buildMealPlan(target: number): MealPlan | null {
  if (!Number.isInteger(target) || target < MEAL_PLAN_KCAL_MIN || target > MEAL_PLAN_KCAL_MAX) return null;

  let best: Candidate | null = null;
  for (const breakfast of MEAL_PLAN_BREAKFASTS) {
    for (const lunch of MEAL_PLAN_MAINS) {
      if (lunch.post === breakfast.post) continue;
      for (const dinner of MEAL_PLAN_MAINS) {
        if (dinner.id === lunch.id || dinner.post === lunch.post || dinner.post === breakfast.post) continue;
        const base = [place(breakfast, 'sang'), place(lunch, 'trua'), place(dinner, 'toi')];
        for (const addOns of ADD_ON_SUBSETS) {
          if (addOns.some((addOn) => addOn.post === breakfast.post || addOn.post === lunch.post || addOn.post === dinner.post)) {
            continue;
          }
          best = consider(best, [...base, ...addOns.map((addOn) => place(addOn, 'them'))], target);
        }
        for (const extra of MEAL_PLAN_MAINS) {
          if (extra.post === breakfast.post || extra.post === lunch.post || extra.post === dinner.post) continue;
          for (const addOns of ADD_ON_SUBSETS) {
            if (addOns.some((addOn) => addOn.post === extra.post)) continue;
            best = consider(
              best,
              [...base, place(extra, 'them'), ...addOns.map((addOn) => place(addOn, 'them'))],
              target,
            );
          }
        }
      }
    }
  }

  if (!best || best.meals.length === 0) return null;
  return { target, meals: best.meals, total: best.total, gap: best.total - target };
}

export function parseMealPlanKcal(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const target = Number(trimmed);
  return buildMealPlan(target) ? target : null;
}
