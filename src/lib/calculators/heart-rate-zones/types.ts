import type { PageCopy } from '../types';

export interface HeartRateZonesCopy extends PageCopy {
  form: {
    legend: string;
    age: string;
    /** Label of the optional resting heart rate field, with its unit. */
    resting: string;
    restingHint: string;
    outOfRange: string;
    restingRejected: string;
  };
  result: {
    title: string;
    maxTitle: string;
    /** Column and row label for 220 − age. */
    byAge: string;
    /** Column and row label for Tanaka's equation. */
    tanaka: string;
    bpm: string;
    rangesTitle: string;
    moderate: string;
    vigorous: string;
    reserveTitle: string;
    reserveHint: string;
    /** The ranges are population averages with wide individual spread. */
    spread: string;
    /** People on heart medication or with a heart condition must ask a doctor. */
    medication: string;
  };
}
