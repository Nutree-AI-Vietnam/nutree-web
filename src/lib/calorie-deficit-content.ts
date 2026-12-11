import { CALORIE_DEFICIT_DE } from './calculators/calorie-deficit/de';
import { CALORIE_DEFICIT_EN } from './calculators/calorie-deficit/en';
import { CALORIE_DEFICIT_ES } from './calculators/calorie-deficit/es';
import { CALORIE_DEFICIT_FR } from './calculators/calorie-deficit/fr';
import { CALORIE_DEFICIT_JA } from './calculators/calorie-deficit/ja';
import { CALORIE_DEFICIT_VI } from './calculators/calorie-deficit/vi';
import { CALORIE_DEFICIT_ZH } from './calculators/calorie-deficit/zh';
import type { CalculatorContent, CalculatorSource, CalorieDeficitCopy } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { CALORIE_DEFICIT_ZH_TW } from './calculators/calorie-deficit/zh-tw';
import { CALORIE_DEFICIT_KO } from './calculators/calorie-deficit/ko';
import { CALORIE_DEFICIT_TH } from './calculators/calorie-deficit/th';
import { CALORIE_DEFICIT_ID } from './calculators/calorie-deficit/id';
import { CALORIE_DEFICIT_MS } from './calculators/calorie-deficit/ms';
import { CALORIE_DEFICIT_RU } from './calculators/calorie-deficit/ru';
import { CALORIE_DEFICIT_KM } from './calculators/calorie-deficit/km';
import { CALORIE_DEFICIT_MY } from './calculators/calorie-deficit/my';
import { CALORIE_DEFICIT_AR } from './calculators/calorie-deficit/ar';

export const CALORIE_DEFICIT_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['calorie-deficit'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const CALORIE_DEFICIT_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('calorie-deficit');

export const CALORIE_DEFICIT_COPY: Record<HomeLanguage, CalorieDeficitCopy> = {
  vi: CALORIE_DEFICIT_VI,
  en: CALORIE_DEFICIT_EN,
  es: CALORIE_DEFICIT_ES,
  fr: CALORIE_DEFICIT_FR,
  de: CALORIE_DEFICIT_DE,
  ja: CALORIE_DEFICIT_JA,
  zh: CALORIE_DEFICIT_ZH,
  'zh-tw': CALORIE_DEFICIT_ZH_TW,
  ko: CALORIE_DEFICIT_KO,
  th: CALORIE_DEFICIT_TH,
  id: CALORIE_DEFICIT_ID,
  ms: CALORIE_DEFICIT_MS,
  ru: CALORIE_DEFICIT_RU,
  km: CALORIE_DEFICIT_KM,
  my: CALORIE_DEFICIT_MY,
  ar: CALORIE_DEFICIT_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - Mifflin et al. 1990: the equation, derived from 498 adults.
 * - FAO/WHO/UNU 2004, section 5.3.1, Table 5.3: PAL bands 1.40–1.69, 1.70–1.99, 2.00–2.40.
 * - Hall et al. 2011: the "3500 kcal per pound rule" ignores the body's adaptation; half-time of
 *   about a year.
 * - CDC "Losing weight": about 1 to 2 pounds a week, more likely to keep the weight off.
 * - Harvard Health Publishing, "Calorie counting made easy" (2024-04-03): not below 1,200 kcal a
 *   day for women or 1,500 for men, except under the supervision of a health professional.
 */
const CALORIE_DEFICIT_SOURCES: CalculatorSource[] = [
  {
    label:
      'Mifflin MD et al. (1990). A new predictive equation for resting energy expenditure in healthy individuals. American Journal of Clinical Nutrition, 51(2):241–247.',
    href: 'https://doi.org/10.1093/ajcn/51.2.241',
  },
  {
    label:
      'FAO/WHO/UNU (2004). Human energy requirements: report of a joint expert consultation. Section 5.3.1, Classification of physical activity levels.',
    href: 'https://www.fao.org/4/y5686e/y5686e07.htm',
  },
  {
    label: 'Hall KD et al. (2011). Quantification of the effect of energy imbalance on bodyweight. The Lancet, 378(9793):826–837.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/',
  },
  {
    label: 'Centers for Disease Control and Prevention. Losing weight.',
    href: 'https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html',
  },
  {
    label: 'Harvard Health Publishing (2024). Calorie counting made easy.',
    href: 'https://www.health.harvard.edu/staying-healthy/calorie-counting-made-easy',
  },
];

export function calorieDeficitSources(): CalculatorSource[] {
  return CALORIE_DEFICIT_SOURCES;
}

export const CALORIE_DEFICIT_CONTENT: CalculatorContent = { copy: CALORIE_DEFICIT_COPY, sources: calorieDeficitSources };
