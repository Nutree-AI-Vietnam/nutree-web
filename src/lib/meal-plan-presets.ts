import { MEAL_PLAN_PATH } from './meal-plan';

/** Public indexable Vietnamese calorie meal-plan preset targets (pSEO). */
export const MEAL_PLAN_PRESETS = [1200, 1300, 1400, 1500, 1600, 1800, 2000] as const;
export type MealPlanPresetKcal = (typeof MEAL_PLAN_PRESETS)[number];

export function mealPlanPresetSlug(kcal: number): string {
  return `${kcal}-calo`;
}

export function mealPlanPresetPath(kcal: number): string {
  return `${MEAL_PLAN_PATH}/${mealPlanPresetSlug(kcal)}`;
}

export function parseMealPlanPresetSlug(slug: string): MealPlanPresetKcal | null {
  const match = /^(\d+)-calo$/.exec(slug);
  if (!match) return null;
  const kcal = Number(match[1]);
  return MEAL_PLAN_PRESETS.find((item) => item === kcal) ?? null;
}
