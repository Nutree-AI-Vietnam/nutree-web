import type { ActivityId } from '../../calories-burned';
import type { PageCopy } from '../types';

export interface CaloriesBurnedCopy extends PageCopy {
  form: {
    legend: string;
    activity: string;
    minutes: string;
    outOfRange: string;
  };
  /** Short, natural name of each activity, with its speed where the MET value depends on it. */
  activities: Record<ActivityId, string>;
  result: {
    title: string;
    session: string;
    perHour: string;
    kcal: string;
    /** "MET value 4.8, Compendium code 17200". */
    metLine: (met: string, code: string) => string;
    restNote: string;
    averageNote: string;
  };
}
