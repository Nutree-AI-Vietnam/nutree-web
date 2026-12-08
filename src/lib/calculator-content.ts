import { BMI_CARD } from './calculators/bmi/card';
import { CALORIE_DEFICIT_CARD } from './calculators/calorie-deficit/card';
import { PROTEIN_CARD } from './calculators/protein/card';
import { TDEE_CARD } from './calculators/tdee/card';
import type { CalculatorCard, CalculatorContent } from './calculators/types';
import type { CalculatorLanguage, CalculatorTool } from './calculator-tools';
import { MACRO_CARD } from './calculators/macro/card';
import { BMR_CARD } from './calculators/bmr/card';
import { WATER_INTAKE_CARD } from './calculators/water-intake/card';
import { BODY_FAT_CARD } from './calculators/body-fat/card';
import { IDEAL_WEIGHT_CARD } from './calculators/ideal-weight/card';
import { WAIST_TO_HEIGHT_CARD } from './calculators/waist-to-height/card';
import { HEART_RATE_ZONES_CARD } from './calculators/heart-rate-zones/card';
import { CALORIES_BURNED_CARD } from './calculators/calories-burned/card';
import { SLEEP_CARD } from './calculators/sleep/card';
import { MICRONUTRIENT_CARD } from './calculators/micronutrients/card';
// --- add new tool imports above this line ---

interface CalculatorRegistration {
  /** Name and one-sentence description in seven languages: small, safe to import from the footer. */
  card: CalculatorCard;
  /** The tool's full page copy and sources, loaded on demand (the shared tests and tooling use it). */
  content: () => Promise<CalculatorContent>;
}

/**
 * Each tool's own content, in one place. A new tool adds ONE import line above (its card) and ONE
 * entry below; everything shared (tools index, footer, related links, generic tests) reads from
 * here, so the shared files never name a tool. The map is typed against the registry, so a tool in
 * `calculator-tools.ts` without an entry here fails `npm run type-check`.
 *
 * The full copy is behind a dynamic import on purpose: the footer is in every page's client
 * bundle and needs only the names, not the copy of every calculator in seven languages.
 */
export const CALCULATOR_CONTENT: Record<CalculatorTool, CalculatorRegistration> = {
  tdee: {
    card: TDEE_CARD,
    content: () => import('./tdee-content').then((m) => ({ copy: m.TDEE_COPY, sources: () => [...m.TDEE_SOURCES] })),
  },
  bmi: { card: BMI_CARD, content: () => import('./bmi-content').then((m) => m.BMI_CONTENT) },
  protein: { card: PROTEIN_CARD, content: () => import('./protein-content').then((m) => m.PROTEIN_CONTENT) },
  'calorie-deficit': {
    card: CALORIE_DEFICIT_CARD,
    content: () => import('./calorie-deficit-content').then((m) => m.CALORIE_DEFICIT_CONTENT),
  },
  macro: { card: MACRO_CARD, content: () => import('./macro-content').then((m) => m.MACRO_CONTENT) },
  bmr: { card: BMR_CARD, content: () => import('./bmr-content').then((m) => m.BMR_CONTENT) },
  'water-intake': { card: WATER_INTAKE_CARD, content: () => import('./water-intake-content').then((m) => m.WATER_INTAKE_CONTENT) },
  'body-fat': { card: BODY_FAT_CARD, content: () => import('./body-fat-content').then((m) => m.BODY_FAT_CONTENT) },
  'ideal-weight': {
    card: IDEAL_WEIGHT_CARD,
    content: () => import('./ideal-weight-content').then((m) => m.IDEAL_WEIGHT_CONTENT),
  },
  'waist-to-height': {
    card: WAIST_TO_HEIGHT_CARD,
    content: () => import('./waist-to-height-content').then((m) => m.WAIST_TO_HEIGHT_CONTENT),
  },
  'heart-rate-zones': {
    card: HEART_RATE_ZONES_CARD,
    content: () => import('./heart-rate-zones-content').then((m) => m.HEART_RATE_ZONES_CONTENT),
  },
  'calories-burned': {
    card: CALORIES_BURNED_CARD,
    content: () => import('./calories-burned-content').then((m) => m.CALORIES_BURNED_CONTENT),
  },
  sleep: { card: SLEEP_CARD, content: () => import('./sleep-content').then((m) => m.SLEEP_CONTENT) },
  micronutrients: {
    card: MICRONUTRIENT_CARD,
    content: () => import('./micronutrient-content').then((m) => m.MICRONUTRIENT_CONTENT),
  },
  // --- add new tools above this line ---
};

/** Short name of a tool in a language: the anchor text of every link to it. */
export function calculatorName(tool: CalculatorTool, language: CalculatorLanguage): string {
  return CALCULATOR_CONTENT[tool].card[language].name;
}

/** One-sentence description of a tool in a language, for its card on the tools index. */
export function calculatorSummary(tool: CalculatorTool, language: CalculatorLanguage): string {
  return CALCULATOR_CONTENT[tool].card[language].summary;
}
