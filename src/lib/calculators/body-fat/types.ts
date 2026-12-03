import type { BodyFatFailure } from '../../body-fat';
import type { PageCopy } from '../types';

export interface BodyFatCopy extends PageCopy {
  form: {
    legend: string;
    neck: string;
    waist: string;
    hip: string;
    /** Added to the weight label, e.g. "optional". */
    optional: string;
    measureTitle: string;
    /** How to measure each site, one short instruction each. */
    measure: { height: string; neck: string; waist: string; waistMale: string; hip: string };
    /** Shown instead of a result when a field is empty or outside the limits. */
    outOfRange: string;
    failures: Record<Exclude<BodyFatFailure, 'invalid'>, string>;
  };
  result: {
    title: string;
    bodyFat: string;
    /** "Estimated body fat" unit, e.g. "%". */
    percent: string;
    fatMass: string;
    leanMass: string;
    /** States the error of the method and that DEXA or similar is the measured value. */
    estimateNote: string;
  };
}
