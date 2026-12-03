/**
 * Arithmetic behind the heart rate zone calculator. Every reference is one the page shows with its
 * source (all opened on 2026-12-03):
 *
 * - Estimated maximum heart rate, first method: 220 minus age. American Heart Association, "Target
 *   Heart Rates Chart" (reviewed 2024-08-12): "Your maximum heart rate is about 220 minus your age."
 * - Second method: 208 − 0.7 × age. Tanaka H, Monahan KD, Seals DR (2001), J Am Coll Cardiol
 *   37(1):153–156, PMID 11153730: a meta-analysis of 351 studies (18,712 subjects) gave
 *   HRmax = 208 − 0.7 × age, confirmed by a laboratory study of 514 healthy adults (209 − 0.7 × age).
 * - Two intensities, as the AHA states them: moderate is about 50–70% of maximum heart rate and
 *   vigorous about 70–85% of maximum. With 220 − age the AHA's own table is reproduced exactly
 *   (for example age 30 → 95–162 bpm over 50–85%; age 45 → 88–149).
 * - Heart rate reserve (Karvonen method): target = (maximum − resting) × intensity + resting.
 *   Rugbumrung et al. (2025), Int J Exerc Sci 18(8):695–711, define the reserve as maximum minus
 *   resting heart rate and give THR = [(MHR − RHR) × %Intensity] + RHR. The same 50–70% and 70–85%
 *   are applied to the reserve here; other guidelines use other percentages for the reserve (ACSM,
 *   as that paper quotes it, calls 40–59% of reserve moderate), which the page says.
 *
 * Maximum heart rates are rounded to a whole bpm first, and every range bound is then rounded to a
 * whole bpm (halves up), so the numbers on the page add up from what it shows. All arithmetic is on
 * integers until the last division, so a result such as 161.5 is exact and rounds to 162.
 */
export const MIN_AGE = 18;
export const MAX_AGE = 80;
export const MIN_RESTING = 30;
export const MAX_RESTING = 120;

/** Intensity bands as percentages of maximum (or of reserve), from the AHA. */
export const MODERATE_PERCENT = { low: 50, high: 70 } as const;
export const VIGOROUS_PERCENT = { low: 70, high: 85 } as const;

export interface Range {
  low: number;
  high: number;
}

export interface IntensityRanges {
  moderate: Range;
  vigorous: Range;
}

export interface HeartRateZonesInput {
  age: number;
  /** Resting heart rate in bpm; leave out (or NaN / empty) to skip the reserve version. */
  resting?: number;
}

export interface HeartRateZonesResult {
  /** 220 − age. */
  maxByAge: number;
  /** 208 − 0.7 × age, rounded to a whole bpm. */
  maxTanaka: number;
  /** Ranges as a percentage of each maximum. */
  ofMax: { byAge: IntensityRanges; tanaka: IntensityRanges };
  /** Heart rate reserve ranges; null when no valid resting heart rate was given. */
  reserve: { byAge: IntensityRanges; tanaka: IntensityRanges } | null;
  /** A resting heart rate was typed but is outside the range the tool accepts, or is not below the maximum. */
  restingRejected: boolean;
}

const isWhole = (value: number) => Number.isFinite(value) && Number.isInteger(value);

export function maxHeartRateByAge(age: number): number {
  return 220 - age;
}

/** 208 − 0.7 × age, as (2080 − 7 × age) ÷ 10 so a .5 is exact, rounded half up. */
export function maxHeartRateTanaka(age: number): number {
  return Math.round((2080 - 7 * age) / 10);
}

const percentOf = (value: number, percent: number) => Math.round((value * percent) / 100);

function rangesOfMax(max: number): IntensityRanges {
  return {
    moderate: { low: percentOf(max, MODERATE_PERCENT.low), high: percentOf(max, MODERATE_PERCENT.high) },
    vigorous: { low: percentOf(max, VIGOROUS_PERCENT.low), high: percentOf(max, VIGOROUS_PERCENT.high) },
  };
}

/** Karvonen: (max − resting) × percent + resting, rounded to a whole bpm. */
function reserveTarget(max: number, resting: number, percent: number): number {
  return Math.round(((max - resting) * percent) / 100 + resting);
}

function rangesOfReserve(max: number, resting: number): IntensityRanges {
  return {
    moderate: {
      low: reserveTarget(max, resting, MODERATE_PERCENT.low),
      high: reserveTarget(max, resting, MODERATE_PERCENT.high),
    },
    vigorous: {
      low: reserveTarget(max, resting, VIGOROUS_PERCENT.low),
      high: reserveTarget(max, resting, VIGOROUS_PERCENT.high),
    },
  };
}

export function calculateHeartRateZones(input: HeartRateZonesInput): HeartRateZonesResult | null {
  const { age } = input;
  if (!isWhole(age) || age < MIN_AGE || age > MAX_AGE) return null;

  const maxByAge = maxHeartRateByAge(age);
  const maxTanaka = maxHeartRateTanaka(age);
  const ofMax = { byAge: rangesOfMax(maxByAge), tanaka: rangesOfMax(maxTanaka) };

  const resting = input.resting;
  const given = resting !== undefined && !Number.isNaN(resting);
  // The reserve only makes sense when resting is a plausible whole number below both maxima.
  const usable =
    given && isWhole(resting) && resting >= MIN_RESTING && resting <= MAX_RESTING && resting < Math.min(maxByAge, maxTanaka);

  return {
    maxByAge,
    maxTanaka,
    ofMax,
    reserve: usable ? { byAge: rangesOfReserve(maxByAge, resting), tanaka: rangesOfReserve(maxTanaka, resting) } : null,
    restingRejected: given && !usable,
  };
}
