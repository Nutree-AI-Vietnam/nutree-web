import { MACRO_DE } from './calculators/macro/de';
import { MACRO_EN } from './calculators/macro/en';
import { MACRO_ES } from './calculators/macro/es';
import { MACRO_FR } from './calculators/macro/fr';
import { MACRO_JA } from './calculators/macro/ja';
import type { MacroCopy } from './calculators/macro/types';
import { MACRO_VI } from './calculators/macro/vi';
import { MACRO_ZH } from './calculators/macro/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { MACRO_ZH_TW } from './calculators/macro/zh-tw';
import { MACRO_KO } from './calculators/macro/ko';
import { MACRO_TH } from './calculators/macro/th';
import { MACRO_ID } from './calculators/macro/id';
import { MACRO_MS } from './calculators/macro/ms';
import { MACRO_RU } from './calculators/macro/ru';
import { MACRO_KM } from './calculators/macro/km';
import { MACRO_MY } from './calculators/macro/my';
import { MACRO_AR } from './calculators/macro/ar';

export const MACRO_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.macro;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const MACRO_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('macro');

export const MACRO_COPY: Record<HomeLanguage, MacroCopy> = {
  vi: MACRO_VI,
  en: MACRO_EN,
  es: MACRO_ES,
  fr: MACRO_FR,
  de: MACRO_DE,
  ja: MACRO_JA,
  zh: MACRO_ZH,
  'zh-tw': MACRO_ZH_TW,
  ko: MACRO_KO,
  th: MACRO_TH,
  id: MACRO_ID,
  ms: MACRO_MS,
  ru: MACRO_RU,
  km: MACRO_KM,
  my: MACRO_MY,
  ar: MACRO_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - Dietary Guidelines for Americans 2020–2025, Appendix 1, Table A1-2: Acceptable Macronutrient
 *   Distribution Ranges for ages 19 and over, protein 10–35%, carbohydrate 45–65%, total fat 20–35%
 *   of calories (the ranges are set by the National Academies; the 2005 report itself was not opened).
 * - FAO 2003, Food energy, section 3.5.1: Atwater general factors 17 kJ/g (4.0 kcal/g) for protein
 *   and carbohydrate, 37 kJ/g (9.0 kcal/g) for fat.
 * - WHO Technical Report Series 935: the safe intake level of 0.83 g protein/kg a day.
 * - ISSN position stand (Jäger et al. 2017): 1.4–2.0 g/kg a day for building and maintaining
 *   muscle, and "greater amounts may be needed for people attempting to restrict energy intake
 *   while maintaining fat-free mass".
 */
const MACRO_SOURCES: CalculatorSource[] = [
  {
    label:
      'U.S. Department of Agriculture and U.S. Department of Health and Human Services (2020). Dietary Guidelines for Americans, 2020–2025, Appendix 1, Table A1-2: Acceptable Macronutrient Distribution Ranges, ages 19 and over.',
    href: 'https://www.dietaryguidelines.gov/sites/default/files/2020-12/Dietary_Guidelines_for_Americans_2020-2025.pdf',
  },
  {
    label: 'FAO (2003). Food energy: methods of analysis and conversion factors. FAO Food and Nutrition Paper 77, section 3.5.1.',
    href: 'https://www.fao.org/uploads/media/FAO_2003_Food_Energy_02.pdf',
  },
  {
    label: 'FAO/WHO/UNU (2007). Protein and amino acid requirements in human nutrition. WHO Technical Report Series 935.',
    href: 'https://iris.who.int/handle/10665/43411',
  },
  {
    label:
      'Jäger R et al. (2017). International Society of Sports Nutrition position stand: protein and exercise. Journal of the International Society of Sports Nutrition, 14:20.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/',
  },
];

export function macroSources(): CalculatorSource[] {
  return MACRO_SOURCES;
}

export const MACRO_CONTENT: CalculatorContent = { copy: MACRO_COPY, sources: macroSources };
