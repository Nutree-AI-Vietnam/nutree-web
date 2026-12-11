import { CALORIES_BURNED_DE } from './calculators/calories-burned/de';
import { CALORIES_BURNED_EN } from './calculators/calories-burned/en';
import { CALORIES_BURNED_ES } from './calculators/calories-burned/es';
import { CALORIES_BURNED_FR } from './calculators/calories-burned/fr';
import { CALORIES_BURNED_JA } from './calculators/calories-burned/ja';
import type { CaloriesBurnedCopy } from './calculators/calories-burned/types';
import { CALORIES_BURNED_VI } from './calculators/calories-burned/vi';
import { CALORIES_BURNED_ZH } from './calculators/calories-burned/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { CALORIES_BURNED_ZH_TW } from './calculators/calories-burned/zh-tw';
import { CALORIES_BURNED_KO } from './calculators/calories-burned/ko';
import { CALORIES_BURNED_TH } from './calculators/calories-burned/th';
import { CALORIES_BURNED_ID } from './calculators/calories-burned/id';
import { CALORIES_BURNED_MS } from './calculators/calories-burned/ms';
import { CALORIES_BURNED_RU } from './calculators/calories-burned/ru';
import { CALORIES_BURNED_KM } from './calculators/calories-burned/km';
import { CALORIES_BURNED_MY } from './calculators/calories-burned/my';
import { CALORIES_BURNED_AR } from './calculators/calories-burned/ar';

export const CALORIES_BURNED_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['calories-burned'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const CALORIES_BURNED_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('calories-burned');

export const CALORIES_BURNED_COPY: Record<HomeLanguage, CaloriesBurnedCopy> = {
  vi: CALORIES_BURNED_VI,
  en: CALORIES_BURNED_EN,
  es: CALORIES_BURNED_ES,
  fr: CALORIES_BURNED_FR,
  de: CALORIES_BURNED_DE,
  ja: CALORIES_BURNED_JA,
  zh: CALORIES_BURNED_ZH,
  'zh-tw': CALORIES_BURNED_ZH_TW,
  ko: CALORIES_BURNED_KO,
  th: CALORIES_BURNED_TH,
  id: CALORIES_BURNED_ID,
  ms: CALORIES_BURNED_MS,
  ru: CALORIES_BURNED_RU,
  km: CALORIES_BURNED_KM,
  my: CALORIES_BURNED_MY,
  ar: CALORIES_BURNED_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs. The category pages
 * of the 2024 Adult Compendium were read as tables (code, MET value, description); the codes and
 * values used are listed in `calories-burned.ts` and checked in its test:
 * - walking: 17190 (3.8), 17200 (4.8), 17220 (5.5), 17080 hiking (6.0), 17131 stair climbing (6.8)
 * - running: 12030 (8.5), 12050 (9.3), 12060 (10.5)
 * - bicycling: 01010 (4.0), 01030 (8.0)
 * - water activities: 18240 (5.8), 18290 (8.0)
 * - conditioning exercise: 02054 (3.5), 02150 (2.3)
 * - dancing: 03042 (6.0); home activities: 05030 (3.3)
 * - Unit conversions page: "1 MET = 1 kcal/kg/hr"; MET = 3.5 ml/kg/min; "METS to Kcal/min = multiply
 *   METS x 3.5 x body weight in kg then divide by 200" (about 5% above 1 kcal/kg/h).
 * - Corrected METs page: the Compendium "does not correct the MET levels for age, body mass, and
 *   sex"; standard METs underestimate measured values, and fall further short as BMI and age rise.
 * - 2024 Adult Compendium page: the tables are for ages 19–59.
 * - Ainsworth et al. 2011 (PMID 21681120), abstract: created to compare results across studies,
 *   "used globally to quantify the energy cost of PA in adults".
 */
const CALORIES_BURNED_SOURCES: CalculatorSource[] = [
  { label: 'Compendium of Physical Activities. 2024 Adult Compendium.', href: 'https://pacompendium.com/adult-compendium/' },
  { label: 'Compendium of Physical Activities. Walking (codes 17).', href: 'https://pacompendium.com/walking/' },
  { label: 'Compendium of Physical Activities. Running (codes 12).', href: 'https://pacompendium.com/running/' },
  { label: 'Compendium of Physical Activities. Bicycling (codes 01).', href: 'https://pacompendium.com/bicycling/' },
  { label: 'Compendium of Physical Activities. Water activities (codes 18).', href: 'https://pacompendium.com/water-activities/' },
  {
    label: 'Compendium of Physical Activities. Conditioning exercises (codes 02).',
    href: 'https://pacompendium.com/conditioning-exercise/',
  },
  { label: 'Compendium of Physical Activities. Dancing (codes 03).', href: 'https://pacompendium.com/dancing/' },
  { label: 'Compendium of Physical Activities. Home activities (codes 05).', href: 'https://pacompendium.com/home-activities/' },
  { label: 'Compendium of Physical Activities. Unit conversions.', href: 'https://pacompendium.com/unite-conversions/' },
  { label: 'Compendium of Physical Activities. Corrected METs.', href: 'https://pacompendium.com/corrected-mets/' },
  {
    label: 'Ainsworth BE et al. (2011). 2011 Compendium of Physical Activities: a second update of codes and MET values. Medicine & Science in Sports & Exercise, 43(8):1575–1581.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/21681120/',
  },
];

export function caloriesBurnedSources(): CalculatorSource[] {
  return CALORIES_BURNED_SOURCES;
}

export const CALORIES_BURNED_CONTENT: CalculatorContent = {
  copy: CALORIES_BURNED_COPY,
  sources: caloriesBurnedSources,
};
