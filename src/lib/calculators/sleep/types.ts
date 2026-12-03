import type { AgeGroup } from '../../sleep';
import type { PageCopy } from '../types';

export interface SleepCopy extends PageCopy {
  form: {
    legend: string;
    ageGroup: string;
    ageGroups: Record<AgeGroup, { label: string; hint: string }>;
    modeLegend: string;
    modeWake: string;
    modeBed: string;
    wakeTime: string;
    bedTime: string;
    latency: string;
    latencyHint: string;
    outOfRange: string;
  };
  result: {
    title: string;
    /** Heading above the bedtimes (a wake-up time was entered). */
    bedtimes: string;
    /** Heading above the wake-up times (a bedtime was entered). */
    wakeTimes: string;
    /** "Recommended for this age group" line, one per age group. */
    recommended: Record<AgeGroup, string>;
    /** One row: `hours` of sleep, e.g. "8 hours of sleep". */
    duration: (hours: string) => string;
    cyclesTitle: string;
    cyclesNote: string;
    /** One cycle row, e.g. "5 cycles, 7 h 30 min". */
    cycle: (count: string, hours: string, minutes: string) => string;
    /** Shown once under the results: the duration is what the evidence covers. */
    evidenceNote: string;
    /** Whether times are shown on a 12-hour clock (AM/PM) in this language. */
    hour12: boolean;
  };
}
