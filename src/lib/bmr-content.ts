import { BMR_DE } from './calculators/bmr/de';
import { BMR_EN } from './calculators/bmr/en';
import { BMR_ES } from './calculators/bmr/es';
import { BMR_FR } from './calculators/bmr/fr';
import { BMR_JA } from './calculators/bmr/ja';
import type { BmrCopy } from './calculators/bmr/types';
import { BMR_VI } from './calculators/bmr/vi';
import { BMR_ZH } from './calculators/bmr/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { BMR_ZH_TW } from './calculators/bmr/zh-tw';
import { BMR_KO } from './calculators/bmr/ko';
import { BMR_TH } from './calculators/bmr/th';
import { BMR_ID } from './calculators/bmr/id';
import { BMR_MS } from './calculators/bmr/ms';
import { BMR_RU } from './calculators/bmr/ru';
import { BMR_KM } from './calculators/bmr/km';
import { BMR_MY } from './calculators/bmr/my';
import { BMR_AR } from './calculators/bmr/ar';

export const BMR_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.bmr;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const BMR_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('bmr');

export const BMR_COPY: Record<HomeLanguage, BmrCopy> = {
  vi: BMR_VI,
  en: BMR_EN,
  es: BMR_ES,
  fr: BMR_FR,
  de: BMR_DE,
  ja: BMR_JA,
  zh: BMR_ZH,
  'zh-tw': BMR_ZH_TW,
  ko: BMR_KO,
  th: BMR_TH,
  id: BMR_ID,
  ms: BMR_MS,
  ru: BMR_RU,
  km: BMR_KM,
  my: BMR_MY,
  ar: BMR_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - Mifflin et al. 1990 (PubMed 2305711): the equation, derived from 498 healthy adults aged 19–78;
 *   the 1919 Harris–Benedict equations overestimated measured resting expenditure by 5%.
 * - Roza and Shizgal 1984 (PubMed 6741850): the revised Harris–Benedict equations, from 239 + 98
 *   subjects; they estimate resting energy expenditure of a normal subject with a precision of 14%.
 *   The abstract does not print the coefficients.
 * - Pavlidou et al. 2023, Table 1 (PMC9967803): the revised coefficients, men 88.362 + 13.397 W +
 *   4.799 H − 5.677 A and women 447.593 + 9.247 W + 3.098 H − 4.330 A (the table prints "4330" for
 *   4.330, a typo; Wikipedia's Harris–Benedict page prints 4.330).
 * - Tang et al. 2025 (PMC12425712): "RMR = [370 + 21.6 * lean body mass (kg)]", the Katch–McArdle
 *   equation.
 */
const BMR_SOURCES: CalculatorSource[] = [
  {
    label:
      'Mifflin MD et al. (1990). A new predictive equation for resting energy expenditure in healthy individuals. American Journal of Clinical Nutrition, 51(2):241–247. PMID 2305711.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/2305711/',
  },
  {
    label:
      'Roza AM, Shizgal HM (1984). The Harris Benedict equation reevaluated: resting energy requirements and the body cell mass. American Journal of Clinical Nutrition, 40(1):168–182. PMID 6741850.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/6741850/',
  },
  {
    label:
      'Pavlidou E et al. (2023). Revised Harris–Benedict equation: new human resting metabolic rate equation. Metabolites, 13(2):189. Table 1 prints the Roza and Shizgal coefficients.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9967803/',
  },
  {
    label:
      'Tang M, Wang J, Xiang Y (2025). Metabolic adaptation fluctuates with different prediction equations: a secondary analysis based on a weight-loss clinical trial. Frontiers in Nutrition. States the Katch-McArdle equation.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12425712/',
  },
];

export function bmrSources(): CalculatorSource[] {
  return BMR_SOURCES;
}

export const BMR_CONTENT: CalculatorContent = { copy: BMR_COPY, sources: bmrSources };
