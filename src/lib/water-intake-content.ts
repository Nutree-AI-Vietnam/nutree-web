import { WATER_INTAKE_DE } from './calculators/water-intake/de';
import { WATER_INTAKE_EN } from './calculators/water-intake/en';
import { WATER_INTAKE_ES } from './calculators/water-intake/es';
import { WATER_INTAKE_FR } from './calculators/water-intake/fr';
import { WATER_INTAKE_JA } from './calculators/water-intake/ja';
import type { WaterIntakeCopy } from './calculators/water-intake/types';
import { WATER_INTAKE_VI } from './calculators/water-intake/vi';
import { WATER_INTAKE_ZH } from './calculators/water-intake/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { WATER_INTAKE_ZH_TW } from './calculators/water-intake/zh-tw';
import { WATER_INTAKE_KO } from './calculators/water-intake/ko';
import { WATER_INTAKE_TH } from './calculators/water-intake/th';
import { WATER_INTAKE_ID } from './calculators/water-intake/id';
import { WATER_INTAKE_MS } from './calculators/water-intake/ms';
import { WATER_INTAKE_RU } from './calculators/water-intake/ru';
import { WATER_INTAKE_KM } from './calculators/water-intake/km';
import { WATER_INTAKE_MY } from './calculators/water-intake/my';
import { WATER_INTAKE_AR } from './calculators/water-intake/ar';

export const WATER_INTAKE_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['water-intake'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const WATER_INTAKE_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('water-intake');

export const WATER_INTAKE_COPY: Record<HomeLanguage, WaterIntakeCopy> = {
  vi: WATER_INTAKE_VI,
  en: WATER_INTAKE_EN,
  es: WATER_INTAKE_ES,
  fr: WATER_INTAKE_FR,
  de: WATER_INTAKE_DE,
  ja: WATER_INTAKE_JA,
  zh: WATER_INTAKE_ZH,
  'zh-tw': WATER_INTAKE_ZH_TW,
  ko: WATER_INTAKE_KO,
  th: WATER_INTAKE_TH,
  id: WATER_INTAKE_ID,
  ms: WATER_INTAKE_MS,
  ru: WATER_INTAKE_RU,
  km: WATER_INTAKE_KM,
  my: WATER_INTAKE_MY,
  ar: WATER_INTAKE_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - EFSA, Summary of Dietary Reference Values, Table 3: water adequate intake, aged 18 and over,
 *   2.5 L men and 2.0 L women; pregnancy 2.3 L; lactation 2.7 L; footnote (c) "includes water from
 *   beverages of all kind, including drinking and mineral water, and from food moisture". These are
 *   the values of the 2010 Scientific Opinion on Dietary Reference Values for water (EFSA Journal
 *   8(3):1459), whose own page returned 403 and was not opened.
 * - EFSA press release: "For water a daily intake of 2.0 litres is considered adequate for women
 *   and 2.5 litres for men."
 * - National Academies news release on the 2004 report: women about 2.7 L and men about 3.7 L of
 *   total water; "about 80 percent" from drinking water and beverages, 20 percent from food;
 *   healthy, sedentary people in temperate climates; very active people or those in hot climates
 *   may need more.
 */
const WATER_INTAKE_SOURCES: CalculatorSource[] = [
  {
    label:
      'European Food Safety Authority. Summary of Dietary Reference Values, Table 3: adequate intakes of water (from the Scientific Opinion on Dietary Reference Values for water, EFSA Journal 2010;8(3):1459).',
    href: 'https://www.efsa.europa.eu/sites/default/files/assets/DRV_Summary_tables_jan_17.pdf',
  },
  {
    label: 'European Food Safety Authority (2010). EFSA sets European dietary reference values for nutrient intakes.',
    href: 'https://www.efsa.europa.eu/en/press/news/nda100326',
  },
  {
    label:
      'National Academies of Sciences, Engineering, and Medicine (2004). Report sets dietary intake levels for water, salt, and potassium to maintain health and reduce chronic disease risk (on the Dietary Reference Intakes for Water, Potassium, Sodium, Chloride, and Sulfate).',
    href: 'https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk',
  },
];

export function waterIntakeSources(): CalculatorSource[] {
  return WATER_INTAKE_SOURCES;
}

export const WATER_INTAKE_CONTENT: CalculatorContent = { copy: WATER_INTAKE_COPY, sources: waterIntakeSources };
