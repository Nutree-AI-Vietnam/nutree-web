import { INPUT_LIMITS, mifflinStJeor, type Sex } from './tdee';

/**
 * Arithmetic behind the public BMR calculator. Each equation is one the page shows with its
 * source (all opened on 2026-12-03):
 *
 * - Mifflin–St Jeor: reused from `tdee.ts` (`mifflinStJeor`), the equation the TDEE calculator
 *   uses (Mifflin et al. 1990, PMID 2305711).
 * - Revised Harris–Benedict (Roza and Shizgal 1984, PMID 6741850), coefficients as printed in
 *   Pavlidou et al. 2023, Metabolites 13(2):189, Table 1 (PMC9967803), and on the Wikipedia
 *   Harris–Benedict page (the paper's table has a typo, "4330", for the women's 4.330):
 *     men:   88.362 + 13.397 × kg + 4.799 × cm − 5.677 × age
 *     women: 447.593 + 9.247 × kg + 3.098 × cm − 4.330 × age
 * - Katch–McArdle: 370 + 21.6 × lean body mass in kg, as written in Tang et al. 2025, Frontiers in
 *   Nutrition (PMC12425712). Lean mass = weight × (1 − body fat share).
 */
export const BODY_FAT_LIMITS = { min: 3, max: 60 } as const;

export const HARRIS_BENEDICT_REVISED: Record<Sex, { base: number; weight: number; height: number; age: number }> = {
  male: { base: 88.362, weight: 13.397, height: 4.799, age: 5.677 },
  female: { base: 447.593, weight: 9.247, height: 3.098, age: 4.33 },
};

export const KATCH_MCARDLE = { base: 370, perKgLean: 21.6 } as const;

export function harrisBenedictRevised(sex: Sex, weightKg: number, heightCm: number, age: number): number {
  const c = HARRIS_BENEDICT_REVISED[sex];
  return c.base + c.weight * weightKg + c.height * heightCm - c.age * age;
}

export function katchMcArdle(leanMassKg: number): number {
  return KATCH_MCARDLE.base + KATCH_MCARDLE.perKgLean * leanMassKg;
}

export interface BmrInput {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  /** Percent of body weight; null or undefined when the visitor left it empty. */
  bodyFatPercent?: number | null;
}

export interface BmrResult {
  /** Nearest 10 kcal, like the TDEE calculator. */
  mifflin: number;
  harrisBenedict: number;
  /** Null when no body fat was given or the value was outside the limits. */
  katchMcArdle: number | null;
  leanMassKg: number | null;
  /** A body fat value was typed but is outside 3–60% or not a number. */
  bodyFatInvalid: boolean;
}

const toTen = (value: number) => Math.round(value / 10) * 10;

function inRange(value: number, { min, max }: { min: number; max: number }): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

export function isValidInput(input: BmrInput): boolean {
  return (
    (input.sex === 'male' || input.sex === 'female') &&
    inRange(input.age, INPUT_LIMITS.age) &&
    inRange(input.heightCm, INPUT_LIMITS.heightCm) &&
    inRange(input.weightKg, INPUT_LIMITS.weightKg)
  );
}

export function calculateBmr(input: BmrInput): BmrResult | null {
  if (!isValidInput(input)) return null;
  const given = input.bodyFatPercent !== null && input.bodyFatPercent !== undefined;
  const bodyFatOk = given && inRange(input.bodyFatPercent as number, BODY_FAT_LIMITS);
  const leanMassKg = bodyFatOk ? input.weightKg * (1 - (input.bodyFatPercent as number) / 100) : null;

  return {
    mifflin: toTen(mifflinStJeor(input.sex, input.weightKg, input.heightCm, input.age)),
    harrisBenedict: toTen(harrisBenedictRevised(input.sex, input.weightKg, input.heightCm, input.age)),
    katchMcArdle: leanMassKg === null ? null : toTen(katchMcArdle(leanMassKg)),
    leanMassKg,
    bodyFatInvalid: given && !bodyFatOk,
  };
}

export { poundsToKg, inchesToCm } from './units';
