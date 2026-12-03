/**
 * Arithmetic behind the calories burned calculator: kcal = MET × body weight (kg) × hours.
 *
 * MET values and codes are copied from the 2024 Adult Compendium of Physical Activities
 * (Herrmann SD et al. 2024, J Sport Health Sci 13(1):6–12, doi:10.1016/j.jshs.2023.10.010), read on
 * 2026-12-03 from the category pages at https://pacompendium.com (the compendium is written for
 * ages 19–59). The paper that set out the system and the earlier tables is the 2011 update
 * (Ainsworth BE et al., Med Sci Sports Exerc 43(8):1575–1581, PMID 21681120). Each activity below
 * keeps its Compendium code in a comment so a value can be checked against the table it came from.
 * An activity whose value could not be read in a table was left out.
 *
 * The result is the energy the body spends during the activity, which includes the energy it
 * would have used at rest anyway; the page says so.
 */
export const MIN_WEIGHT_KG = 35;
export const MAX_WEIGHT_KG = 250;
export const MIN_MINUTES = 1;
export const MAX_MINUTES = 600;

export const ACTIVITIES = [
  { id: 'walking-moderate', code: '17190', met: 3.8 }, // Walking, 2.8 to 3.4 mph, level, moderate pace, firm surface
  { id: 'walking-brisk', code: '17200', met: 4.8 }, // Walking, 3.5 to 3.9 mph, level, brisk, firm surface, walking for exercise
  { id: 'walking-very-brisk', code: '17220', met: 5.5 }, // Walking, 4.0 to 4.4 mph, level, firm surface, very brisk pace
  { id: 'hiking', code: '17080', met: 6.0 }, // Hiking, cross country
  { id: 'stairs', code: '17131', met: 6.8 }, // Stair climbing, general
  { id: 'running-easy', code: '12030', met: 8.5 }, // Running, 5.0 to 5.2 mph (12 min/mile)
  { id: 'running-moderate', code: '12050', met: 9.3 }, // Running, 6 to 6.3 mph (10 min/mile)
  { id: 'running-fast', code: '12060', met: 10.5 }, // Running, 6.7 mph (9 min/mile)
  { id: 'cycling-leisure', code: '01010', met: 4.0 }, // Bicycling, <10 mph, leisure, to work or for pleasure
  { id: 'cycling-moderate', code: '01030', met: 8.0 }, // Bicycling, 12-13.9 mph, leisure, moderate effort
  { id: 'swimming-easy', code: '18240', met: 5.8 }, // Swimming laps, freestyle, slow, recreational
  { id: 'swimming-fast', code: '18290', met: 8.0 }, // Swimming, crawl, medium speed, ~50 yards/minute, vigorous effort
  { id: 'strength', code: '02054', met: 3.5 }, // Resistance (weight) training, multiple exercises, 8-15 reps at varied resistance
  { id: 'yoga', code: '02150', met: 2.3 }, // Yoga, Hatha
  { id: 'housework', code: '05030', met: 3.3 }, // Cleaning, house or cabin, general, moderate effort
  { id: 'dancing', code: '03042', met: 6.0 }, // Ballroom dance, recreational (waltz, foxtrot, cha-cha, swing)
] as const;

export type ActivityId = (typeof ACTIVITIES)[number]['id'];

export interface CaloriesBurnedInput {
  weightKg: number;
  activity: ActivityId;
  minutes: number;
}

export interface CaloriesBurnedResult {
  met: number;
  code: string;
  /** Calories for the whole session, whole kcal. */
  session: number;
  /** Calories for one hour of the same activity at this weight, whole kcal. */
  perHour: number;
}

export function isActivity(value: string): value is ActivityId {
  return ACTIVITIES.some((activity) => activity.id === value);
}

/** kcal = MET × kg × hours, with the MET taken in tenths so the division is exact. */
function kcal(metTenths: number, weightKg: number, minutes: number): number {
  return Math.round((metTenths * weightKg * minutes) / (10 * 60));
}

export function calculateCaloriesBurned(input: CaloriesBurnedInput): CaloriesBurnedResult | null {
  const { weightKg, minutes } = input;
  if (!Number.isFinite(weightKg) || weightKg < MIN_WEIGHT_KG || weightKg > MAX_WEIGHT_KG) return null;
  if (!Number.isFinite(minutes) || minutes < MIN_MINUTES || minutes > MAX_MINUTES) return null;
  const activity = ACTIVITIES.find((item) => item.id === input.activity);
  if (!activity) return null;

  const metTenths = Math.round(activity.met * 10);
  return {
    met: activity.met,
    code: activity.code,
    session: kcal(metTenths, weightKg, minutes),
    perHour: kcal(metTenths, weightKg, 60),
  };
}
