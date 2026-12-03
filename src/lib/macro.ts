import { PROTEIN_LIMITS, PROTEIN_PER_KG } from './protein';

/**
 * Arithmetic behind the public macro calculator. Each reference is one the page shows with its
 * source (all opened on 2026-12-03):
 *
 * - Energy per gram: 4 kcal for protein, 4 for carbohydrate, 9 for fat, the Atwater general
 *   factors (FAO, Food energy: methods of analysis and conversion factors, 2003, section 3.5.1).
 * - Protein per kg of body weight is read from `protein.ts` (nothing new is introduced here):
 *   maintain = the 0.83 g/kg safe intake for adults (WHO Technical Report Series 935); lose fat =
 *   the top of the 1.4–2.0 g/kg range of the ISSN position stand, which says that people who
 *   restrict energy intake may need more than that range's minimum; build muscle = the middle of
 *   the same 1.4–2.0 g/kg range.
 * - Fat is set at 25% of calories, inside the 20–35% adult range. The choice of 25% is the tool's
 *   own and is stated on the page; carbohydrate takes the rest.
 * - Ranges: Acceptable Macronutrient Distribution Ranges for adults, 10–35% protein, 45–65%
 *   carbohydrate, 20–35% fat (National Academies DRI 2005; reproduced in Dietary Guidelines for
 *   Americans 2020–2025, Appendix 1, Table A1-2).
 */
export type MacroGoal = 'maintain' | 'lose' | 'build';
export type MacroName = 'protein' | 'carbs' | 'fat';
export type RangeStatus = 'below' | 'within' | 'above';

export const KCAL_PER_GRAM: Record<MacroName, number> = { protein: 4, carbs: 4, fat: 9 };

/** Adult AMDR, in percent of energy. */
export const AMDR: Record<MacroName, { low: number; high: number }> = {
  protein: { low: 10, high: 35 },
  carbs: { low: 45, high: 65 },
  fat: { low: 20, high: 35 },
};

/** Share of calories given to fat: one value inside the 20–35% range. */
export const FAT_SHARE = 0.25;

/** The page is for adults; outside these ranges there is no result. */
export const MACRO_LIMITS = {
  calories: { min: 1000, max: 6000 },
  weightKg: PROTEIN_LIMITS.weightKg,
} as const;

/** Grams of protein per kg of body weight for a goal, taken from the ranges in `protein.ts`. */
export function proteinPerKgFor(goal: MacroGoal): number {
  if (goal === 'maintain') return PROTEIN_PER_KG.general.low;
  const { low, high } = PROTEIN_PER_KG.active;
  return goal === 'lose' ? high : (low + high) / 2;
}

export function isMacroGoal(value: string): value is MacroGoal {
  return value === 'maintain' || value === 'lose' || value === 'build';
}

export interface MacroInput {
  calories: number;
  weightKg: number;
  goal: MacroGoal;
}

export interface MacroShare {
  grams: number;
  kcal: number;
  /** Whole percent of calories. The three add up to 100. */
  percent: number;
  status: RangeStatus;
}

export interface MacroResult {
  perKg: number;
  protein: MacroShare;
  carbs: MacroShare;
  fat: MacroShare;
  /** The protein for this body weight would use all the calories; fat and carbohydrate got what was left. */
  proteinUsesAllCalories: boolean;
  /** At least one macro is outside its adult range. */
  anyOutside: boolean;
}

function inRange(value: number, { min, max }: { min: number; max: number }): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

export function isValidInput(input: MacroInput): boolean {
  return inRange(input.calories, MACRO_LIMITS.calories) && inRange(input.weightKg, MACRO_LIMITS.weightKg) && isMacroGoal(input.goal);
}

function statusOf(name: MacroName, percent: number): RangeStatus {
  const { low, high } = AMDR[name];
  return percent < low ? 'below' : percent > high ? 'above' : 'within';
}

export function calculateMacros(input: MacroInput): MacroResult | null {
  if (!isValidInput(input)) return null;
  const { calories, weightKg, goal } = input;
  const perKg = proteinPerKgFor(goal);

  const wantedProtein = weightKg * perKg * KCAL_PER_GRAM.protein;
  const proteinKcal = Math.min(wantedProtein, calories);
  const fatKcal = Math.min(calories * FAT_SHARE, calories - proteinKcal);
  const carbKcal = calories - proteinKcal - fatKcal;

  const proteinPercent = Math.round((proteinKcal / calories) * 100);
  const fatPercent = Math.round((fatKcal / calories) * 100);
  const carbPercent = 100 - proteinPercent - fatPercent;

  const share = (name: MacroName, kcal: number, percent: number): MacroShare => ({
    grams: Math.round(kcal / KCAL_PER_GRAM[name]),
    kcal: Math.round(kcal),
    percent,
    status: statusOf(name, percent),
  });

  const protein = share('protein', proteinKcal, proteinPercent);
  const carbs = share('carbs', carbKcal, carbPercent);
  const fat = share('fat', fatKcal, fatPercent);

  return {
    perKg,
    protein,
    carbs,
    fat,
    proteinUsesAllCalories: wantedProtein >= calories,
    anyOutside: [protein, carbs, fat].some((item) => item.status !== 'within'),
  };
}

export { poundsToKg } from './units';
