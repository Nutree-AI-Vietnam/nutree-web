import type { MacroGoal, RangeStatus } from '../../macro';
import type { PageCopy } from '../types';

export interface MacroCopy extends PageCopy {
  form: {
    legend: string;
    calories: string;
    caloriesUnit: string;
    /** "Not sure of your calories? Use the {TDEE link} or the {deficit link}." The two names are links. */
    calorieHelp: { before: string; between: string; after: string };
    goal: string;
    goalOptions: Record<MacroGoal, { label: string; hint: string }>;
    outOfRange: string;
  };
  result: {
    title: string;
    protein: string;
    carbs: string;
    fat: string;
    gramsValue: (grams: string) => string;
    percentValue: (percent: string) => string;
    /** Adult range for one macro, e.g. "Adult range 10–35%". */
    range: (low: string, high: string) => string;
    status: Record<RangeStatus, string>;
    /** Protein per kg of body weight for the chosen goal. */
    proteinBasis: (perKg: string) => string;
    /** How fat and carbohydrate were set. */
    fatBasis: (fatPercent: string) => string;
    /** Shown when at least one macro is outside its range. */
    outsideNote: string;
    /** Shown when the protein for this body weight uses all the calories. */
    allCaloriesNote: string;
  };
}
