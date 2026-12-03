import type { PageCopy } from '../types';

export interface BmrCopy extends PageCopy {
  form: {
    legend: string;
    bodyFat: string;
    bodyFatHint: string;
    bodyFatInvalid: string;
    outOfRange: string;
  };
  result: {
    title: string;
    perDay: string;
    mifflin: string;
    mifflinNote: string;
    harris: string;
    harrisNote: string;
    katch: string;
    katchNote: string;
    katchMissing: string;
    /** One or two sentences on why the equations give different numbers. */
    why: string;
    /** "For your total daily needs, use the {TDEE link}." The name is a link. */
    next: { before: string; after: string };
  };
}
