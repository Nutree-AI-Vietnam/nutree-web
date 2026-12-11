import { MICRONUTRIENT_DE } from './calculators/micronutrients/de';
import { MICRONUTRIENT_EN } from './calculators/micronutrients/en';
import { MICRONUTRIENT_ES } from './calculators/micronutrients/es';
import { MICRONUTRIENT_FR } from './calculators/micronutrients/fr';
import { MICRONUTRIENT_JA } from './calculators/micronutrients/ja';
import type { MicronutrientCopy } from './calculators/micronutrients/types';
import { MICRONUTRIENT_VI } from './calculators/micronutrients/vi';
import { MICRONUTRIENT_ZH } from './calculators/micronutrients/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { MICRONUTRIENT_ZH_TW } from './calculators/micronutrients/zh-tw';
import { MICRONUTRIENT_KO } from './calculators/micronutrients/ko';
import { MICRONUTRIENT_TH } from './calculators/micronutrients/th';
import { MICRONUTRIENT_ID } from './calculators/micronutrients/id';
import { MICRONUTRIENT_MS } from './calculators/micronutrients/ms';
import { MICRONUTRIENT_RU } from './calculators/micronutrients/ru';
import { MICRONUTRIENT_KM } from './calculators/micronutrients/km';
import { MICRONUTRIENT_MY } from './calculators/micronutrients/my';
import { MICRONUTRIENT_AR } from './calculators/micronutrients/ar';

export const MICRONUTRIENT_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.micronutrients;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const MICRONUTRIENT_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('micronutrients');

export const MICRONUTRIENT_COPY: Record<HomeLanguage, MicronutrientCopy> = {
  vi: MICRONUTRIENT_VI,
  en: MICRONUTRIENT_EN,
  es: MICRONUTRIENT_ES,
  fr: MICRONUTRIENT_FR,
  de: MICRONUTRIENT_DE,
  ja: MICRONUTRIENT_JA,
  zh: MICRONUTRIENT_ZH,
  'zh-tw': MICRONUTRIENT_ZH_TW,
  ko: MICRONUTRIENT_KO,
  th: MICRONUTRIENT_TH,
  id: MICRONUTRIENT_ID,
  ms: MICRONUTRIENT_MS,
  ru: MICRONUTRIENT_RU,
  km: MICRONUTRIENT_KM,
  my: MICRONUTRIENT_MY,
  ar: MICRONUTRIENT_AR,
};

/**
 * Opened on 2026-12-08. The PDF is the 2016 book issued with Quyết định 2615/QĐ-BYT.
 * Tables checked that day: 15 (fiber), 19 (iron, both absorption columns), 20 (zinc, moderate
 * absorption) and appendix 7 (potassium adequate intake and the sodium dietary goal under
 * 2,000 mg). Section 4.3 quotes the sugar shares; 25 g is 5% of 2,000 kcal, the fixed
 * ceiling the app uses.
 */
const MICRONUTRIENT_SOURCES: CalculatorSource[] = [
  {
    label:
      'Bộ Y tế – Viện Dinh dưỡng (2016). Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam. Nhà xuất bản Y học. Ban hành kèm Quyết định số 2615/QĐ-BYT ngày 16 tháng 6 năm 2016. Bảng 15, 19, 20, mục 4.3 và phụ lục 7.',
    href: 'https://file.hstatic.net/200000713511/file/nhu-cau-dinh-duong-khuyen-nghi-cho-nguoi-viet-nam-bo-y-te-2016_1351b03467f74a40a14580ae822b6e1c.pdf',
    lang: 'vi',
  },
];

export function micronutrientSources(): CalculatorSource[] {
  return MICRONUTRIENT_SOURCES;
}

export const MICRONUTRIENT_CONTENT: CalculatorContent = {
  copy: MICRONUTRIENT_COPY,
  sources: micronutrientSources,
};
