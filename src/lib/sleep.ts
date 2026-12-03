/**
 * Arithmetic behind the sleep calculator. Each reference is one the page shows with its source (all
 * opened on 2026-12-03):
 *
 * - Adults: "Adults should sleep 7 or more hours per night on a regular basis to promote optimal
 *   health." Watson NF et al. (2015), AASM and Sleep Research Society joint consensus, Sleep
 *   38(6):843–844, PMID 26039963 (full text PMC4434546). The statement adds that sleeping more than
 *   9 hours may be appropriate for young adults, people recovering from sleep debt and people with
 *   illnesses, and that it is uncertain whether more than 9 hours carries risk for others.
 * - Children and teenagers: Paruthi S et al. (2016), AASM paediatric consensus, J Clin Sleep Med
 *   12(6):785–786, doi:10.5664/jcsm.5866 (PMC4877308): 6 to 12 years 9 to 12 hours per 24 hours on a
 *   regular basis; 13 to 18 years 8 to 10 hours. Under 6 the same statement counts naps in the
 *   24 hours, so a bedtime for the night alone cannot be derived from it and those ages are left out.
 * - Cycles: NHLBI, "How Sleep Works: Sleep Phases and Stages" (updated 2022-03-24): "The cycle starts
 *   over every 80 to 100 minutes. Usually there are four to six cycles per night." The page uses 90
 *   minutes, the middle of that range, and shows cycles for adults only, because the same NHLBI page
 *   says sleep patterns change as people mature.
 *
 * The 15 minutes to fall asleep is a starting value the visitor changes, not a norm. Times are in
 * minutes since midnight and wrap around the day.
 */
export const AGE_GROUPS = ['child', 'teen', 'adult'] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];

export interface SleepRecommendation {
  /** Lowest recommended hours of sleep. */
  minHours: number;
  /** Highest recommended hours; null for adults, where the statement says "7 or more". */
  maxHours: number | null;
  /** Whole-hour durations the page shows. For adults, 9 is the top of the usual range. */
  options: readonly number[];
}

export const RECOMMENDATIONS: Record<AgeGroup, SleepRecommendation> = {
  child: { minHours: 9, maxHours: 12, options: [9, 10, 11, 12] },
  teen: { minHours: 8, maxHours: 10, options: [8, 9, 10] },
  adult: { minHours: 7, maxHours: null, options: [7, 8, 9] },
};

/** Midpoint of NHLBI's "80 to 100 minutes" per cycle. */
export const CYCLE_MINUTES = 90;
/** Cycle counts shown for adults: 5 × 90 = 7 h 30 min and 6 × 90 = 9 h, both at or above 7 hours. */
export const ADULT_CYCLE_COUNTS = [5, 6] as const;

export const DEFAULT_LATENCY_MINUTES = 15;
export const MAX_LATENCY_MINUTES = 120;

export type SleepMode = 'wake' | 'bed';

export interface SleepInput {
  ageGroup: AgeGroup;
  /** 'wake': `clock` is the wake-up time, results are bedtimes. 'bed': `clock` is the bedtime, results are wake-up times. */
  mode: SleepMode;
  /** "HH:MM", 24-hour, as a time input gives it. */
  clock: string;
  /** Minutes to fall asleep, whole minutes 0 to 120. */
  latencyMinutes: number;
}

export interface SleepOption {
  /** Minutes asleep. */
  sleepMinutes: number;
  /** Time to go to bed (mode 'wake') or to wake (mode 'bed'), in minutes since midnight, 0 to 1439. */
  time: number;
}

export interface SleepResult {
  /** Whole-hour options, shortest sleep first. */
  durations: Array<SleepOption & { hours: number }>;
  /** Adults only; empty otherwise. */
  cycles: Array<SleepOption & { cycles: number }>;
}

const DAY = 24 * 60;

export function isAgeGroup(value: string): value is AgeGroup {
  return AGE_GROUPS.some((group) => group === value);
}

/** "07:30" → 450; anything that is not a 24-hour HH:MM → null. */
export function parseClock(value: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** Minutes since midnight → "07:30" (24-hour) or "7:30 AM" (12-hour). */
export function formatClock(time: number, hour12: boolean): string {
  const hours = Math.floor(time / 60);
  const minutes = time % 60;
  const mm = String(minutes).padStart(2, '0');
  if (!hour12) return `${String(hours).padStart(2, '0')}:${mm}`;
  const suffix = hours < 12 ? 'AM' : 'PM';
  return `${hours % 12 === 0 ? 12 : hours % 12}:${mm} ${suffix}`;
}

const wrap = (minutes: number) => ((minutes % DAY) + DAY) % DAY;

export function calculateSleepTimes(input: SleepInput): SleepResult | null {
  if (!isAgeGroup(input.ageGroup)) return null;
  const clock = parseClock(input.clock);
  if (clock === null) return null;
  const { latencyMinutes } = input;
  if (!Number.isInteger(latencyMinutes) || latencyMinutes < 0 || latencyMinutes > MAX_LATENCY_MINUTES) return null;

  // Going to bed at T and waking at W: W = T + latency + sleep, so T = W − sleep − latency.
  const timeFor = (sleepMinutes: number) =>
    wrap(input.mode === 'wake' ? clock - sleepMinutes - latencyMinutes : clock + latencyMinutes + sleepMinutes);

  const durations = RECOMMENDATIONS[input.ageGroup].options.map((hours) => ({
    hours,
    sleepMinutes: hours * 60,
    time: timeFor(hours * 60),
  }));
  const cycles =
    input.ageGroup === 'adult'
      ? ADULT_CYCLE_COUNTS.map((count) => ({
          cycles: count,
          sleepMinutes: count * CYCLE_MINUTES,
          time: timeFor(count * CYCLE_MINUTES),
        }))
      : [];
  return { durations, cycles };
}
