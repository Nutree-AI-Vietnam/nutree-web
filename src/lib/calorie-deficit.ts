import { calculateTdee, MINIMUM_TARGET, type ActivityLevel, type Sex } from './tdee';

/**
 * Arithmetic behind the public calorie deficit calculator. Each reference is one the page shows
 * with its source (all opened on 2026-12-03):
 *
 * - Maintenance: the TDEE calculator's figure (`calculateTdee` in `tdee.ts`): Mifflin–St Jeor
 *   (Mifflin et al. 1990, doi:10.1093/ajcn/51.2.241) times the middle of the FAO/WHO/UNU 2004
 *   activity band. It is reused, not repeated, so both pages show the same number.
 * - Energy in body fat: 7,700 kcal per kg, the metric form of the "3,500 kcal per pound" rule of
 *   thumb (3,500 ÷ 0.4536 = 7,716, rounded). Hall et al. 2011 (Lancet 378:826–837, PMC3880593)
 *   say the rule ignores the body's adaptation, so real loss runs slower than it predicts.
 * - Floors: intake should not fall below 1,200 kcal a day for women or 1,500 for men, except
 *   under a health professional's supervision (Harvard Health Publishing, "Calorie counting made
 *   easy", 2024-04-03). The values are `MINIMUM_TARGET` in `tdee.ts`.
 * - Pace: CDC describes about 1 to 2 pounds (0.45–0.9 kg) a week as gradual and steady, so the
 *   1 kg a week option is flagged as faster than that.
 */
export const PACES = [0.25, 0.5, 0.75, 1] as const;
export type PaceKgPerWeek = (typeof PACES)[number];

/** kcal in one kilogram of body fat under the rule of thumb the page states. */
export const KCAL_PER_KG_FAT = 7700;
/** 2 lb in kg: the top of the 1–2 lb a week range CDC calls gradual. */
export const GRADUAL_PACE_MAX_KG = 0.907;

export interface CalorieDeficitInput {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
  pace: PaceKgPerWeek;
}

export interface CalorieDeficitResult {
  /** Estimated maintenance calories, nearest 10 kcal (same figure as the TDEE calculator). */
  maintenance: number;
  /** Daily deficit for the chosen pace, nearest 10 kcal. */
  dailyDeficit: number;
  /** maintenance − dailyDeficit. May be under the floor: check `belowFloor` before showing it. */
  target: number;
  /** 1,200 kcal (female) or 1,500 kcal (male). */
  floor: number;
  belowFloor: boolean;
  /** Whole percent the target is under maintenance. */
  percentBelow: number;
  /** When `belowFloor`: the fastest listed pace that stays at or above the floor, or null if none does. */
  slowerPace: PaceKgPerWeek | null;
  /** The chosen pace is faster than 1–2 lb (0.45–0.9 kg) a week. */
  fasterThanGradual: boolean;
}

const toTen = (value: number) => Math.round(value / 10) * 10;

/** Daily deficit, in kcal, that the rule of thumb gives for a pace in kg a week. */
export function dailyDeficitFor(pace: PaceKgPerWeek): number {
  return toTen((pace * KCAL_PER_KG_FAT) / 7);
}

export function isPace(value: number): value is PaceKgPerWeek {
  return PACES.some((pace) => pace === value);
}

export function calculateCalorieDeficit(input: CalorieDeficitInput): CalorieDeficitResult | null {
  if (!isPace(input.pace)) return null;
  const tdee = calculateTdee({ ...input, goal: 'recomp' });
  if (!tdee) return null;

  const maintenance = tdee.tdee;
  const floor = MINIMUM_TARGET[input.sex];
  const dailyDeficit = dailyDeficitFor(input.pace);
  const target = maintenance - dailyDeficit;
  const belowFloor = target < floor;
  const slower = belowFloor ? PACES.filter((pace) => pace < input.pace && maintenance - dailyDeficitFor(pace) >= floor) : [];

  return {
    maintenance,
    dailyDeficit,
    target,
    floor,
    belowFloor,
    percentBelow: Math.round((dailyDeficit / maintenance) * 100),
    slowerPace: slower.length > 0 ? slower[slower.length - 1] : null,
    fasterThanGradual: input.pace > GRADUAL_PACE_MAX_KG,
  };
}
