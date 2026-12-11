import { WAIST_TO_HEIGHT_DE } from './calculators/waist-to-height/de';
import { WAIST_TO_HEIGHT_EN } from './calculators/waist-to-height/en';
import { WAIST_TO_HEIGHT_ES } from './calculators/waist-to-height/es';
import { WAIST_TO_HEIGHT_FR } from './calculators/waist-to-height/fr';
import { WAIST_TO_HEIGHT_JA } from './calculators/waist-to-height/ja';
import type { WaistToHeightCopy } from './calculators/waist-to-height/types';
import { WAIST_TO_HEIGHT_VI } from './calculators/waist-to-height/vi';
import { WAIST_TO_HEIGHT_ZH } from './calculators/waist-to-height/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { WAIST_TO_HEIGHT_ZH_TW } from './calculators/waist-to-height/zh-tw';
import { WAIST_TO_HEIGHT_KO } from './calculators/waist-to-height/ko';
import { WAIST_TO_HEIGHT_TH } from './calculators/waist-to-height/th';
import { WAIST_TO_HEIGHT_ID } from './calculators/waist-to-height/id';
import { WAIST_TO_HEIGHT_MS } from './calculators/waist-to-height/ms';
import { WAIST_TO_HEIGHT_RU } from './calculators/waist-to-height/ru';
import { WAIST_TO_HEIGHT_KM } from './calculators/waist-to-height/km';
import { WAIST_TO_HEIGHT_MY } from './calculators/waist-to-height/my';
import { WAIST_TO_HEIGHT_AR } from './calculators/waist-to-height/ar';

export const WAIST_TO_HEIGHT_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['waist-to-height'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const WAIST_TO_HEIGHT_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('waist-to-height');

export const WAIST_TO_HEIGHT_COPY: Record<HomeLanguage, WaistToHeightCopy> = {
  vi: WAIST_TO_HEIGHT_VI,
  en: WAIST_TO_HEIGHT_EN,
  es: WAIST_TO_HEIGHT_ES,
  fr: WAIST_TO_HEIGHT_FR,
  de: WAIST_TO_HEIGHT_DE,
  ja: WAIST_TO_HEIGHT_JA,
  zh: WAIST_TO_HEIGHT_ZH,
  'zh-tw': WAIST_TO_HEIGHT_ZH_TW,
  ko: WAIST_TO_HEIGHT_KO,
  th: WAIST_TO_HEIGHT_TH,
  id: WAIST_TO_HEIGHT_ID,
  ms: WAIST_TO_HEIGHT_MS,
  ru: WAIST_TO_HEIGHT_RU,
  km: WAIST_TO_HEIGHT_KM,
  my: WAIST_TO_HEIGHT_MY,
  ar: WAIST_TO_HEIGHT_AR,
};

/**
 * Opened on 2026-12-03 and checked against the claim it backs. NICE guideline NG246, "Overweight
 * and obesity management" (published 14 January 2025, last updated 8 January 2026):
 * - 1.9.14: the three bands (0.4 to 0.49, 0.5 to 0.59, 0.6 or more) and "for people with a BMI under
 *   35 kg/m² of both sexes and all ethnicities, including adults with high muscle mass";
 * - 1.9.15: "keep their waist to less than half their height (so a waist-to-height ratio of under 0.5)";
 * - 1.9.8 and the rationale: use the ratio as well as BMI in adults with BMI under 35, because people
 *   with a BMI over 35 are always likely to have a high ratio;
 * - Box 1: find the bottom of the ribs and the top of the hips, wrap the tape midway between them
 *   (just above the belly button), breathe out naturally; same units for waist and height; divide.
 */
const WAIST_TO_HEIGHT_SOURCES: CalculatorSource[] = [
  {
    label:
      'NICE (2025, updated 2026). Overweight and obesity management, NICE guideline NG246: Identifying and assessing overweight, obesity and central adiposity (recommendations 1.9.5 to 1.9.15 and box 1).',
    href: 'https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity',
  },
];

export function waistToHeightSources(): CalculatorSource[] {
  return WAIST_TO_HEIGHT_SOURCES;
}

export const WAIST_TO_HEIGHT_CONTENT: CalculatorContent = { copy: WAIST_TO_HEIGHT_COPY, sources: waistToHeightSources };
