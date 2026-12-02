/**
 * Arithmetic behind the public TDEE calculator. Every constant here is one the site already
 * publishes with its source, in `/blog/tdee-la-gi` or on `/research`:
 *
 * - BMR: Mifflin–St Jeor (Mifflin et al. 1990, doi:10.1093/ajcn/51.2.241).
 * - Activity: the three adult lifestyle bands of FAO/WHO/UNU 2004 (PAL 1.40–1.69, 1.70–1.99,
 *   2.00–2.40). The calculator shows the middle of the band and the band's two ends.
 * - Goal: Nutree's own product rule from `/research`: −300 kcal to cut, +300 kcal to bulk, 0 for
 *   recomp, never below estimated BMR or 1,200 kcal (female) / 1,500 kcal (male).
 * - Protein: 1.4–2.0 g per kg of body weight a day for people who train (ISSN position stand,
 *   Jäger et al. 2017, doi:10.1186/s12970-017-0177-8).
 */
export type Sex = 'male' | 'female';
export type ActivityLevel = 'light' | 'moderate' | 'vigorous';
export type Goal = 'cut' | 'recomp' | 'bulk';

export const PAL: Record<ActivityLevel, { low: number; mid: number; high: number }> = {
  light: { low: 1.4, mid: 1.55, high: 1.69 },
  moderate: { low: 1.7, mid: 1.85, high: 1.99 },
  vigorous: { low: 2.0, mid: 2.2, high: 2.4 },
};

export const GOAL_ADJUSTMENT: Record<Goal, number> = { cut: -300, recomp: 0, bulk: 300 };
export const MINIMUM_TARGET: Record<Sex, number> = { female: 1200, male: 1500 };
export const PROTEIN_PER_KG = { low: 1.4, high: 2.0 } as const;

/** The equation was built on adults; outside these ranges the calculator shows no result. */
export const INPUT_LIMITS = {
  age: { min: 18, max: 80 },
  heightCm: { min: 130, max: 220 },
  weightKg: { min: 35, max: 250 },
} as const;

export interface TdeeInput {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
  goal: Goal;
}

export interface TdeeResult {
  bmr: number;
  tdee: number;
  tdeeLow: number;
  tdeeHigh: number;
  target: number;
  /** True when the goal adjustment would have gone under BMR or the minimum, and was held there. */
  floorApplied: boolean;
  weeklyBudget: number;
  proteinLow: number;
  proteinHigh: number;
}

export const poundsToKg = (pounds: number) => pounds * 0.45359237;
export const inchesToCm = (inches: number) => inches * 2.54;

export function mifflinStJeor(sex: Sex, weightKg: number, heightCm: number, age: number): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
}

function inRange(value: number, { min, max }: { min: number; max: number }): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

export function isValidInput(input: TdeeInput): boolean {
  return (
    inRange(input.age, INPUT_LIMITS.age) &&
    inRange(input.heightCm, INPUT_LIMITS.heightCm) &&
    inRange(input.weightKg, INPUT_LIMITS.weightKg)
  );
}

/** Energy figures are estimates, so they are shown to the nearest 10 kcal. */
const toTen = (value: number) => Math.round(value / 10) * 10;

export function calculateTdee(input: TdeeInput): TdeeResult | null {
  if (!isValidInput(input)) return null;

  const bmr = mifflinStJeor(input.sex, input.weightKg, input.heightCm, input.age);
  const band = PAL[input.activity];
  const tdee = bmr * band.mid;
  const wanted = tdee + GOAL_ADJUSTMENT[input.goal];
  const floor = Math.max(bmr, MINIMUM_TARGET[input.sex]);
  const target = Math.max(wanted, floor);

  return {
    bmr: toTen(bmr),
    tdee: toTen(tdee),
    tdeeLow: toTen(bmr * band.low),
    tdeeHigh: toTen(bmr * band.high),
    target: toTen(target),
    floorApplied: wanted < floor,
    weeklyBudget: toTen(target) * 7,
    proteinLow: Math.round(input.weightKg * PROTEIN_PER_KG.low),
    proteinHigh: Math.round(input.weightKg * PROTEIN_PER_KG.high),
  };
}
