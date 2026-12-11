import { SLEEP_DE } from './calculators/sleep/de';
import { SLEEP_EN } from './calculators/sleep/en';
import { SLEEP_ES } from './calculators/sleep/es';
import { SLEEP_FR } from './calculators/sleep/fr';
import { SLEEP_JA } from './calculators/sleep/ja';
import type { SleepCopy } from './calculators/sleep/types';
import { SLEEP_VI } from './calculators/sleep/vi';
import { SLEEP_ZH } from './calculators/sleep/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { SLEEP_ZH_TW } from './calculators/sleep/zh-tw';
import { SLEEP_KO } from './calculators/sleep/ko';
import { SLEEP_TH } from './calculators/sleep/th';
import { SLEEP_ID } from './calculators/sleep/id';
import { SLEEP_MS } from './calculators/sleep/ms';
import { SLEEP_RU } from './calculators/sleep/ru';
import { SLEEP_KM } from './calculators/sleep/km';
import { SLEEP_MY } from './calculators/sleep/my';
import { SLEEP_AR } from './calculators/sleep/ar';

export const SLEEP_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.sleep;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const SLEEP_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('sleep');

export const SLEEP_COPY: Record<HomeLanguage, SleepCopy> = {
  vi: SLEEP_VI,
  en: SLEEP_EN,
  es: SLEEP_ES,
  fr: SLEEP_FR,
  de: SLEEP_DE,
  ja: SLEEP_JA,
  zh: SLEEP_ZH,
  'zh-tw': SLEEP_ZH_TW,
  ko: SLEEP_KO,
  th: SLEEP_TH,
  id: SLEEP_ID,
  ms: SLEEP_MS,
  ru: SLEEP_RU,
  km: SLEEP_KM,
  my: SLEEP_MY,
  ar: SLEEP_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - Watson et al. 2015 (PMC4434546): "Adults should sleep 7 or more hours per night on a regular
 *   basis to promote optimal health"; more than 9 hours "may be appropriate for young adults,
 *   individuals recovering from sleep debt, and individuals with illnesses"; individual variability
 *   in sleep need is influenced by genetic, behavioral, medical and environmental factors.
 * - Paruthi et al. 2016 (PMC4877308): 6 to 12 years 9 to 12 hours per 24 hours; 13 to 18 years 8 to
 *   10 hours; infants and children under 6 are given per 24 hours including naps; no recommendation
 *   for infants under 4 months.
 * - NHLBI, "How Sleep Works: Sleep Phases and Stages" (updated 2022-03-24): "The cycle starts over
 *   every 80 to 100 minutes. Usually there are four to six cycles per night."; more deep sleep early
 *   in the night and more REM later; sleep patterns change as people mature.
 */
const SLEEP_SOURCES: CalculatorSource[] = [
  {
    label:
      'Watson NF et al. (2015). Recommended amount of sleep for a healthy adult: a joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society. Sleep, 38(6):843–844.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/',
  },
  {
    label:
      'Paruthi S et al. (2016). Recommended amount of sleep for pediatric populations: a consensus statement of the American Academy of Sleep Medicine. Journal of Clinical Sleep Medicine, 12(6):785–786.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4877308/',
  },
  {
    label: 'National Heart, Lung, and Blood Institute (updated 2022). How sleep works: sleep phases and stages.',
    href: 'https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep',
  },
];

export function sleepSources(): CalculatorSource[] {
  return SLEEP_SOURCES;
}

export const SLEEP_CONTENT: CalculatorContent = { copy: SLEEP_COPY, sources: sleepSources };
