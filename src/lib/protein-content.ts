import { PROTEIN_DE } from './calculators/protein/de';
import { PROTEIN_EN } from './calculators/protein/en';
import { PROTEIN_ES } from './calculators/protein/es';
import { PROTEIN_FR } from './calculators/protein/fr';
import { PROTEIN_JA } from './calculators/protein/ja';
import { PROTEIN_VI } from './calculators/protein/vi';
import { PROTEIN_ZH } from './calculators/protein/zh';
import type { CalculatorContent, CalculatorSource, ProteinCopy } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { PROTEIN_ZH_TW } from './calculators/protein/zh-tw';
import { PROTEIN_KO } from './calculators/protein/ko';
import { PROTEIN_TH } from './calculators/protein/th';
import { PROTEIN_ID } from './calculators/protein/id';
import { PROTEIN_MS } from './calculators/protein/ms';
import { PROTEIN_RU } from './calculators/protein/ru';
import { PROTEIN_KM } from './calculators/protein/km';
import { PROTEIN_MY } from './calculators/protein/my';
import { PROTEIN_AR } from './calculators/protein/ar';

export const PROTEIN_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.protein;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the TDEE page. */
export const PROTEIN_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('protein');

export const PROTEIN_COPY: Record<HomeLanguage, ProteinCopy> = {
  vi: PROTEIN_VI,
  en: PROTEIN_EN,
  es: PROTEIN_ES,
  fr: PROTEIN_FR,
  de: PROTEIN_DE,
  ja: PROTEIN_JA,
  zh: PROTEIN_ZH,
  'zh-tw': PROTEIN_ZH_TW,
  ko: PROTEIN_KO,
  th: PROTEIN_TH,
  id: PROTEIN_ID,
  ms: PROTEIN_MS,
  ru: PROTEIN_RU,
  km: PROTEIN_KM,
  my: PROTEIN_MY,
  ar: PROTEIN_AR,
};

/**
 * The Vietnamese article on protein for fat loss is a different search intent (a guide, not a
 * tool); the calculator links to it and it links back. English has no such article yet.
 */
export const PROTEIN_ARTICLE: Partial<Record<HomeLanguage, { href: string; intro: string; anchor: string }>> = {
  vi: {
    href: '/blog/an-bao-nhieu-protein-de-giam-mo',
    intro: 'Muốn hiểu vì sao protein quan trọng khi giảm mỡ và cách chia vào các bữa? Đọc bài',
    anchor: 'ăn bao nhiêu protein để giảm mỡ',
  },
  es: {
    href: '/es/blog/perder-grasa-y-perder-peso-es-lo-mismo',
    intro: '¿Quieres entender cómo cuidar la masa muscular mientras bajas de grasa? Lee nuestra guía sobre',
    anchor: 'la diferencia entre perder grasa y perder peso',
  },
};

export const PROTEIN_SOURCES: CalculatorSource[] = [
  {
    label: 'FAO/WHO/UNU (2007). Protein and amino acid requirements in human nutrition. WHO Technical Report Series 935.',
    href: 'https://iris.who.int/handle/10665/43411',
  },
  {
    label:
      'Jäger R et al. (2017). International Society of Sports Nutrition position stand: protein and exercise. Journal of the International Society of Sports Nutrition, 14:20.',
    href: 'https://doi.org/10.1186/s12970-017-0177-8',
  },
  {
    label:
      'Bauer J et al. (2013). Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. Journal of the American Medical Directors Association, 14(8):542–559.',
    href: 'https://doi.org/10.1016/j.jamda.2013.05.021',
  },
];

export const PROTEIN_CONTENT: CalculatorContent = { copy: PROTEIN_COPY, sources: () => PROTEIN_SOURCES };
