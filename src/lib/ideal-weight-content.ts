import { IDEAL_WEIGHT_DE } from './calculators/ideal-weight/de';
import { IDEAL_WEIGHT_EN } from './calculators/ideal-weight/en';
import { IDEAL_WEIGHT_ES } from './calculators/ideal-weight/es';
import { IDEAL_WEIGHT_FR } from './calculators/ideal-weight/fr';
import { IDEAL_WEIGHT_JA } from './calculators/ideal-weight/ja';
import type { IdealWeightCopy } from './calculators/ideal-weight/types';
import { IDEAL_WEIGHT_VI } from './calculators/ideal-weight/vi';
import { IDEAL_WEIGHT_ZH } from './calculators/ideal-weight/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { IDEAL_WEIGHT_ZH_TW } from './calculators/ideal-weight/zh-tw';
import { IDEAL_WEIGHT_KO } from './calculators/ideal-weight/ko';
import { IDEAL_WEIGHT_TH } from './calculators/ideal-weight/th';
import { IDEAL_WEIGHT_ID } from './calculators/ideal-weight/id';
import { IDEAL_WEIGHT_MS } from './calculators/ideal-weight/ms';
import { IDEAL_WEIGHT_RU } from './calculators/ideal-weight/ru';
import { IDEAL_WEIGHT_KM } from './calculators/ideal-weight/km';
import { IDEAL_WEIGHT_MY } from './calculators/ideal-weight/my';
import { IDEAL_WEIGHT_AR } from './calculators/ideal-weight/ar';

export const IDEAL_WEIGHT_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['ideal-weight'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const IDEAL_WEIGHT_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('ideal-weight');

export const IDEAL_WEIGHT_COPY: Record<HomeLanguage, IdealWeightCopy> = {
  vi: IDEAL_WEIGHT_VI,
  en: IDEAL_WEIGHT_EN,
  es: IDEAL_WEIGHT_ES,
  fr: IDEAL_WEIGHT_FR,
  de: IDEAL_WEIGHT_DE,
  ja: IDEAL_WEIGHT_JA,
  zh: IDEAL_WEIGHT_ZH,
  'zh-tw': IDEAL_WEIGHT_ZH_TW,
  ko: IDEAL_WEIGHT_KO,
  th: IDEAL_WEIGHT_TH,
  id: IDEAL_WEIGHT_ID,
  ms: IDEAL_WEIGHT_MS,
  ru: IDEAL_WEIGHT_RU,
  km: IDEAL_WEIGHT_KM,
  my: IDEAL_WEIGHT_MY,
  ar: IDEAL_WEIGHT_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - WHO TRS 894 (2000), Table 2.1: normal range 18.50–24.99; BMI "age-independent and the same for
 *   both sexes"; the same BMI may not mean the same fatness in different populations.
 * - WHO expert consultation 2004 (Lancet; PubMed abstract PMID 14726171): WHO cut-offs kept as the
 *   international classification; further action points 23.0, 27.5, 32.5, 37.5 kg/m².
 * - Peterson et al. 2016 (PMC4841935): the Devine, Robinson, Miller and Hamwi equations as the tool
 *   uses them; "there is no single ideal weight that applies universally"; clinicians favour a
 *   range of target weights.
 * - Pai and Paloucek 2000 (PubMed 10981254): the equations came from height-weight tables and drug
 *   dosing (Devine); IBW was treated as a stand-in for lean body weight.
 */
const IDEAL_WEIGHT_SOURCES: CalculatorSource[] = [
  {
    label: 'WHO (2000). Obesity: preventing and managing the global epidemic. WHO Technical Report Series 894, table 2.1.',
    href: 'https://iris.who.int/handle/10665/42330',
  },
  {
    label:
      'WHO expert consultation (2004). Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. The Lancet, 363(9403):157–163.',
    href: 'https://doi.org/10.1016/S0140-6736(03)15268-3',
  },
  {
    label:
      'Peterson CM et al. (2016). Universal equation for estimating ideal body weight and body weight at any BMI. American Journal of Clinical Nutrition, 103(5):1197–1203. Lists the Hamwi (1964), Devine (1974), Robinson (1983) and Miller (1983) equations.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4841935/',
  },
  {
    label: 'Pai MP, Paloucek FP (2000). The origin of the “ideal” body weight equations. Annals of Pharmacotherapy, 34(9):1066–1069.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/10981254/',
  },
];

export function idealWeightSources(): CalculatorSource[] {
  return IDEAL_WEIGHT_SOURCES;
}

export const IDEAL_WEIGHT_CONTENT: CalculatorContent = { copy: IDEAL_WEIGHT_COPY, sources: idealWeightSources };
