import { CALORIE_SCANNER_PATH } from './calorie-scanner-content';
import { calculatorName } from './calculator-content';
import { CALCULATOR_PATHS, type CalculatorTool } from './calculator-tools';

export interface VietnameseToolLink {
  href: string;
  label: string;
}

const SCANNER_LINK: VietnameseToolLink = {
  href: CALORIE_SCANNER_PATH.vi,
  label: 'App scan calo bằng hình ảnh của Nutree',
};

function tool(id: CalculatorTool): VietnameseToolLink {
  return { href: CALCULATOR_PATHS[id].vi, label: calculatorName(id, 'vi') };
}

/**
 * Two to four neighbouring Vietnamese tools. BMI and the sleep calculator are included from
 * pages a crawler already reaches (TDEE, body measurements, the scanner). The photo scanner
 * is added on the energy tools, where a logged meal is the next step.
 */
const RELATED: Record<CalculatorTool, readonly CalculatorTool[]> = {
  tdee: ['bmi', 'protein', 'calorie-deficit'],
  bmi: ['tdee', 'ideal-weight', 'body-fat'],
  protein: ['tdee', 'macro', 'micronutrients'],
  'calorie-deficit': ['tdee', 'bmr', 'calories-burned'],
  macro: ['protein', 'tdee', 'micronutrients'],
  bmr: ['tdee', 'calorie-deficit', 'calories-burned'],
  'water-intake': ['sleep', 'micronutrients', 'calories-burned'],
  'body-fat': ['bmi', 'waist-to-height', 'ideal-weight'],
  'ideal-weight': ['bmi', 'body-fat', 'tdee'],
  'waist-to-height': ['bmi', 'body-fat', 'ideal-weight'],
  'heart-rate-zones': ['calories-burned', 'sleep', 'tdee'],
  'calories-burned': ['tdee', 'heart-rate-zones', 'calorie-deficit'],
  sleep: ['tdee', 'water-intake', 'heart-rate-zones'],
  micronutrients: ['protein', 'macro', 'water-intake'],
};

const WITH_SCANNER = new Set<CalculatorTool>(['tdee', 'protein', 'macro', 'calorie-deficit']);

/** Day-of-eating tool. Linked from the energy calculators a visitor uses to pick a calorie target. */
const MEAL_PLAN_LINK: VietnameseToolLink = { href: '/thuc-don-giam-can', label: 'Thực đơn giảm cân' };
const WITH_MEAL_PLAN = new Set<CalculatorTool>(['tdee', 'calorie-deficit', 'macro']);

export const VIETNAMESE_RELATED_TOOLS_HEADING = 'Công cụ liên quan';

export function vietnameseRelatedToolLinks(current: CalculatorTool): VietnameseToolLink[] {
  const links = RELATED[current].map(tool);
  if (WITH_SCANNER.has(current)) links.push(SCANNER_LINK);
  if (WITH_MEAL_PLAN.has(current)) links.push(MEAL_PLAN_LINK);
  return links;
}

/** Neighbours on the meal-plan page itself. It is not a calculator-registry id. */
export function mealPlanRelatedLinks(): VietnameseToolLink[] {
  return [...(['tdee', 'macro', 'calorie-deficit'] as const).map(tool), SCANNER_LINK];
}

/** The scanner page is not in the calculator registry, so its neighbours are listed here. */
export function vietnameseScannerRelatedLinks(): VietnameseToolLink[] {
  return (['tdee', 'bmi', 'protein', 'sleep'] as const).map(tool);
}
