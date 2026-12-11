import { BMI_DE } from './calculators/bmi/de';
import { BMI_EN } from './calculators/bmi/en';
import { BMI_ES } from './calculators/bmi/es';
import { BMI_FR } from './calculators/bmi/fr';
import { BMI_JA } from './calculators/bmi/ja';
import { BMI_VI } from './calculators/bmi/vi';
import { BMI_ZH } from './calculators/bmi/zh';
import type { BmiCopy, CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { BMI_ZH_TW } from './calculators/bmi/zh-tw';
import { BMI_KO } from './calculators/bmi/ko';
import { BMI_TH } from './calculators/bmi/th';
import { BMI_ID } from './calculators/bmi/id';
import { BMI_MS } from './calculators/bmi/ms';
import { BMI_RU } from './calculators/bmi/ru';
import { BMI_KM } from './calculators/bmi/km';
import { BMI_MY } from './calculators/bmi/my';
import { BMI_AR } from './calculators/bmi/ar';

export const BMI_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.bmi;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the TDEE page. */
export const BMI_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('bmi');

export const BMI_COPY: Record<HomeLanguage, BmiCopy> = {
  vi: BMI_VI,
  en: BMI_EN,
  es: BMI_ES,
  fr: BMI_FR,
  de: BMI_DE,
  ja: BMI_JA,
  zh: BMI_ZH,
  'zh-tw': BMI_ZH_TW,
  ko: BMI_KO,
  th: BMI_TH,
  id: BMI_ID,
  ms: BMI_MS,
  ru: BMI_RU,
  km: BMI_KM,
  my: BMI_MY,
  ar: BMI_AR,
};

/** Pages in these languages start with the WHO action points for Asian populations switched on. */
export const BMI_ASIAN_POINTS_DEFAULT: ReadonlySet<HomeLanguage> = new Set<HomeLanguage>([
  'vi',
  'ja',
  'zh',
  'zh-tw',
  'ko',
  'th',
  'id',
  'ms',
  'km',
  'my',
]);

const WHO_SOURCES: CalculatorSource[] = [
  {
    label: 'WHO (2000). Obesity: preventing and managing the global epidemic. WHO Technical Report Series 894, table 2.1.',
    href: 'https://iris.who.int/handle/10665/42330',
  },
  {
    label:
      'WHO expert consultation (2004). Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. The Lancet, 363(9403):157–163.',
    href: 'https://doi.org/10.1016/S0140-6736(03)15268-3',
  },
];

const JAPAN_SOURCES: CalculatorSource[] = [
  {
    label: '厚生労働省 e-ヘルスネット「肥満と健康」（日本肥満学会の肥満度分類）',
    href: 'https://kennet.mhlw.go.jp/information/information/food/e-02-001.html',
    lang: 'ja',
  },
  {
    label: '日本肥満学会（JASSO）「肥満と肥満症」',
    href: 'https://www.jasso.or.jp/contents/wod/index.html',
    lang: 'ja',
  },
];

const CHINA_SOURCES: CalculatorSource[] = [
  {
    label: '国家卫生健康委员会《居民体重管理核心知识（2024年版）释义》（引用 WS/T 428-2013《成人体重判定》）',
    href: 'https://www.gov.cn/zhengce/zhengceku/202407/P020240703481519509521.pdf',
    lang: 'zh-Hans',
  },
];

/** Sources shown under the calculator: WHO on every page, plus the national standard on ja and zh. */
export function bmiSources(language: HomeLanguage): CalculatorSource[] {
  if (language === 'ja') return [...WHO_SOURCES, ...JAPAN_SOURCES];
  if (language === 'zh') return [...WHO_SOURCES, ...CHINA_SOURCES];
  return WHO_SOURCES;
}

export const BMI_CONTENT: CalculatorContent = { copy: BMI_COPY, sources: bmiSources };
