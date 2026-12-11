import { BODY_FAT_DE } from './calculators/body-fat/de';
import { BODY_FAT_EN } from './calculators/body-fat/en';
import { BODY_FAT_ES } from './calculators/body-fat/es';
import { BODY_FAT_FR } from './calculators/body-fat/fr';
import { BODY_FAT_JA } from './calculators/body-fat/ja';
import type { BodyFatCopy } from './calculators/body-fat/types';
import { BODY_FAT_VI } from './calculators/body-fat/vi';
import { BODY_FAT_ZH } from './calculators/body-fat/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { BODY_FAT_ZH_TW } from './calculators/body-fat/zh-tw';
import { BODY_FAT_KO } from './calculators/body-fat/ko';
import { BODY_FAT_TH } from './calculators/body-fat/th';
import { BODY_FAT_ID } from './calculators/body-fat/id';
import { BODY_FAT_MS } from './calculators/body-fat/ms';
import { BODY_FAT_RU } from './calculators/body-fat/ru';
import { BODY_FAT_KM } from './calculators/body-fat/km';
import { BODY_FAT_MY } from './calculators/body-fat/my';
import { BODY_FAT_AR } from './calculators/body-fat/ar';

export const BODY_FAT_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['body-fat'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const BODY_FAT_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('body-fat');

export const BODY_FAT_COPY: Record<HomeLanguage, BodyFatCopy> = {
  vi: BODY_FAT_VI,
  en: BODY_FAT_EN,
  es: BODY_FAT_ES,
  fr: BODY_FAT_FR,
  de: BODY_FAT_DE,
  ja: BODY_FAT_JA,
  zh: BODY_FAT_ZH,
  'zh-tw': BODY_FAT_ZH_TW,
  ko: BODY_FAT_KO,
  th: BODY_FAT_TH,
  id: BODY_FAT_ID,
  ms: BODY_FAT_MS,
  ru: BODY_FAT_RU,
  km: BODY_FAT_KM,
  my: BODY_FAT_MY,
  ar: BODY_FAT_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - Sungur et al. 2023 (PMC10565745): the men's and women's equations in the form the tool uses
 *   (density, then 495 ÷ density − 450), the neck, waist and hip sites, and the citation of
 *   Hodgdon and Beckett, Naval Health Research Center report 84-11 (1984). The 1984 reports could
 *   not be opened (the DTIC archive was down), so they are not cited as sources.
 * - Foulis et al. 2023 (PMC10282178): the same method in inches, "a standard error of the estimate
 *   of 3%–4% BF", reproducibility within 1% BF for trained observers, and that against DXA the
 *   circumferences read 6.0 % under at the start of the study.
 * - Potter et al. 2022 (PMC9008774): the method overestimates lean people and underestimates people
 *   with higher body fat, and "is not suitable for applications requiring quantitative body
 *   composition assessment".
 */
const BODY_FAT_SOURCES: CalculatorSource[] = [
  {
    label:
      'Sungur A et al. (2023). Body fat percentage and infarct size in patients with non-ST segment elevation myocardial infarction. Northern Clinics of Istanbul, 10(5):567–574. Gives the US Navy equations and cites Hodgdon JA, Beckett MB (1984), Naval Health Research Center report 84-11.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10565745/',
  },
  {
    label:
      'Foulis SA et al. (2023). Body composition changes during 8 weeks of military training are not accurately captured by circumference-based assessments. Frontiers in Physiology, 14:1183836.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10282178/',
  },
  {
    label:
      'Potter AW et al. (2022). Circumference-based predictions of body fat revisited: preliminary results from a US Marine Corps body composition survey. Frontiers in Physiology, 13:868627.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9008774/',
  },
];

export function bodyFatSources(): CalculatorSource[] {
  return BODY_FAT_SOURCES;
}

export const BODY_FAT_CONTENT: CalculatorContent = { copy: BODY_FAT_COPY, sources: bodyFatSources };
