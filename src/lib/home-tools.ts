import { CALORIE_SCANNER_PATH } from './calorie-scanner-content';
import { ALL_TOOLS_LABEL } from './calculator-labels';
import { calculatorName } from './calculator-content';
import { CALCULATOR_PATHS, toolsIndexPath } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { MEAL_PLAN_PATH } from './meal-plan';

/** Homepage tools block. Other home languages have no copy for this block. */
export const HOME_TOOLS_HEADING = {
  vi: 'Công cụ miễn phí',
  en: 'Free tools',
  es: 'Herramientas gratuitas',
} as const;

export type HomeToolsLanguage = keyof typeof HOME_TOOLS_HEADING;

export function isHomeToolsLanguage(language: HomeLanguage): language is HomeToolsLanguage {
  return language === 'vi' || language === 'en' || language === 'es';
}

export interface HomeToolLink {
  href: string;
  label: string;
}

/**
 * Crawlable tool links for the homepage. Calculator hrefs come from CALCULATOR_PATHS.
 * calculatorName() is the label when it is already the anchor this block should use.
 * Spanish has no scanner page, so that card links the English scanner.
 */
export function homeToolLinks(language: HomeToolsLanguage): HomeToolLink[] {
  if (language === 'vi') {
    return [
      { href: CALCULATOR_PATHS.tdee.vi, label: calculatorName('tdee', 'vi') },
      { href: CALCULATOR_PATHS.protein.vi, label: 'Tính protein theo cân nặng' },
      { href: MEAL_PLAN_PATH, label: 'Thực đơn giảm cân 1 ngày' },
      { href: CALORIE_SCANNER_PATH.vi, label: 'App scan calo bằng hình ảnh' },
    ];
  }
  if (language === 'en') {
    return [
      { href: CALCULATOR_PATHS.tdee.en, label: calculatorName('tdee', 'en') },
      { href: CALCULATOR_PATHS.macro.en, label: 'macro calculator' },
      { href: CALCULATOR_PATHS.protein.en, label: 'protein calculator' },
      { href: CALORIE_SCANNER_PATH.en, label: 'AI Calorie Scanner' },
    ];
  }
  return [
    { href: CALCULATOR_PATHS.tdee.es, label: 'calculadora de TDEE' },
    { href: CALCULATOR_PATHS.protein.es, label: 'calculadora de proteínas' },
    { href: CALCULATOR_PATHS.macro.es, label: 'calculadora de macros' },
    { href: CALORIE_SCANNER_PATH.en, label: 'escáner de calorías con IA' },
  ];
}

export function homeToolsHub(language: HomeToolsLanguage): HomeToolLink {
  return { href: toolsIndexPath(language), label: ALL_TOOLS_LABEL[language] };
}
