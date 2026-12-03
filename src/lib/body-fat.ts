import { inchesToCm, poundsToKg } from './units';

/**
 * Arithmetic behind the public body fat calculator: the US Navy circumference method of Hodgdon
 * and Beckett (Naval Health Research Center reports 84-11, men, and 84-29, women, 1984). It
 * predicts body density from circumferences and height, then converts density to percent body fat
 * with the Siri equation (495 ÷ density − 450). Lengths are in centimetres, logarithms base 10:
 *
 * - Men:   density = 1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)
 * - Women: density = 1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)
 *
 * Sources opened on 2026-12-03:
 * - Sungur A et al. (2023), North Clin Istanb 10(5):567–574, doi:10.14744/nci.2023.87259, writes both
 *   equations in exactly this form and cites the Hodgdon and Beckett report. (The 1984 reports
 *   themselves could not be opened: the DTIC archive was down.)
 * - Foulis SA et al. (2023), Front Physiol 14:1183836: the same method in its inch form, a standard
 *   error of the estimate of 3–4 % body fat, and the measurement sites. In its sample of military
 *   trainees the method read about 6 points under DXA, so the error is not only random.
 * - Potter AW et al. (2022), Front Physiol 13:868627: the method tends to overestimate lean people
 *   and underestimate people with higher body fat, and is "not suitable for applications requiring
 *   quantitative body composition assessment".
 *
 * No category labels ("athlete", "obese" ...) are given: no authoritative source for the ranges
 * was opened.
 */
export type Sex = 'female' | 'male';

/** Plausibility limits for the entry fields (not from a source): outside them the tool shows no result. */
export const BODY_FAT_LIMITS = {
  heightCm: { min: 120, max: 230 },
  neckCm: { min: 20, max: 70 },
  waistCm: { min: 40, max: 250 },
  hipCm: { min: 50, max: 250 },
  weightKg: { min: 30, max: 300 },
} as const;

export interface BodyFatInput {
  sex: Sex;
  heightCm: number;
  neckCm: number;
  waistCm: number;
  /** Required for women, ignored for men. */
  hipCm?: number;
  /** Optional: with it the result also splits the weight into fat mass and lean mass. */
  weightKg?: number;
}

export type BodyFatFailure = 'invalid' | 'waist-not-above-neck' | 'implausible';

export interface BodyFatSuccess {
  ok: true;
  /** Percent body fat, to one decimal. */
  bodyFatPercent: number;
  /** Only when a valid weight was given, in kg to one decimal. */
  fatMassKg?: number;
  leanMassKg?: number;
}

export type BodyFatResult = BodyFatSuccess | { ok: false; reason: BodyFatFailure };

export { inchesToCm, poundsToKg };

function inRange(value: number, { min, max }: { min: number; max: number }): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

const toTenth = (value: number) => Math.round(value * 10) / 10;

/** Body density from the Hodgdon and Beckett equations. `circumferenceCm` is waist − neck (men) or waist + hip − neck (women). */
export function bodyDensity(sex: Sex, circumferenceCm: number, heightCm: number): number {
  return sex === 'male'
    ? 1.0324 - 0.19077 * Math.log10(circumferenceCm) + 0.15456 * Math.log10(heightCm)
    : 1.29579 - 0.35004 * Math.log10(circumferenceCm) + 0.221 * Math.log10(heightCm);
}

/** Siri equation: percent body fat from body density. */
export const siriPercent = (density: number) => 495 / density - 450;

export function calculateBodyFat(input: BodyFatInput): BodyFatResult {
  const { sex, heightCm, neckCm, waistCm, hipCm, weightKg } = input;
  const limits = BODY_FAT_LIMITS;
  if (sex !== 'male' && sex !== 'female') return { ok: false, reason: 'invalid' };
  if (!inRange(heightCm, limits.heightCm) || !inRange(neckCm, limits.neckCm) || !inRange(waistCm, limits.waistCm)) {
    return { ok: false, reason: 'invalid' };
  }
  if (sex === 'female' && !inRange(hipCm ?? Number.NaN, limits.hipCm)) return { ok: false, reason: 'invalid' };

  const circumference = sex === 'male' ? waistCm - neckCm : waistCm + (hipCm as number) - neckCm;
  if (!(circumference > 0) || (sex === 'male' && waistCm <= neckCm)) return { ok: false, reason: 'waist-not-above-neck' };

  const percent = siriPercent(bodyDensity(sex, circumference, heightCm));
  if (!Number.isFinite(percent) || percent <= 0 || percent >= 100) return { ok: false, reason: 'implausible' };

  const result: BodyFatSuccess = { ok: true, bodyFatPercent: toTenth(percent) };
  if (weightKg !== undefined && inRange(weightKg, limits.weightKg)) {
    result.fatMassKg = toTenth((weightKg * percent) / 100);
    result.leanMassKg = toTenth(weightKg - (weightKg * percent) / 100);
  }
  return result;
}
