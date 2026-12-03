import type { ClassicFormula } from '../../ideal-weight';
import type { PageCopy } from '../types';

export interface IdealWeightCopy extends PageCopy {
  form: {
    legend: string;
    outOfRange: string;
  };
  result: {
    title: string;
    /** Heading of the BMI-based range, shown first. */
    rangeTitle: string;
    rangeValue: (low: string, high: string, unit: string) => string;
    rangeNote: string;
    /**
     * Only the vi, ja and zh copy has it: the weight at BMI 23.0, WHO's first action point for
     * Asian populations (the reference the BMI tool already uses). Shown right after the range.
     */
    asian?: { title: string; value: (kg: string, unit: string) => string; note: string };
    classicTitle: string;
    /** Says these are historical estimates built for drug dosing, not health targets. */
    classicNote: string;
    formulas: Record<ClassicFormula, { name: string; year: string }>;
    formulaValue: (kg: string, unit: string) => string;
    /** Shown when the height is under 5 feet, where the formulas do not apply. */
    belowFiveFeet: string;
  };
}
