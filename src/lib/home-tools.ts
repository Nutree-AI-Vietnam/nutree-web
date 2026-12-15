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
 * Spanish links its own scanner page.
 */
export function homeToolLinks(language: HomeToolsLanguage): HomeToolLink[] {
  if (language === 'vi') {
    return [
      { href: CALCULATOR_PATHS.tdee.vi, label: calculatorName('tdee', 'vi') },
      { href: CALCULATOR_PATHS.protein.vi, label: 'Tính protein theo cân nặng' },
      { href: MEAL_PLAN_PATH, label: 'Thực đơn giảm cân 1 ngày' },
      { href: CALORIE_SCANNER_PATH.vi, label: 'App scan calo bằng hình ảnh' },
      { href: CALCULATOR_PATHS.bmi.vi, label: calculatorName('bmi', 'vi') },
      { href: CALCULATOR_PATHS.sleep.vi, label: calculatorName('sleep', 'vi') },
      { href: CALCULATOR_PATHS['ideal-weight'].vi, label: calculatorName('ideal-weight', 'vi') },
      { href: CALCULATOR_PATHS.macro.vi, label: calculatorName('macro', 'vi') },
    ];
  }
  if (language === 'en') {
    return [
      { href: CALCULATOR_PATHS.tdee.en, label: calculatorName('tdee', 'en') },
      { href: CALCULATOR_PATHS.macro.en, label: 'macro calculator' },
      { href: CALCULATOR_PATHS.protein.en, label: 'protein calculator' },
      { href: CALORIE_SCANNER_PATH.en, label: 'AI Calorie Scanner' },
      { href: CALCULATOR_PATHS.bmi.en, label: calculatorName('bmi', 'en') },
      { href: CALCULATOR_PATHS.sleep.en, label: calculatorName('sleep', 'en') },
      // calculatorName() is "Healthy weight range calculator", not the anchor for this card.
      { href: CALCULATOR_PATHS['ideal-weight'].en, label: 'ideal weight calculator' },
      { href: CALCULATOR_PATHS['calorie-deficit'].en, label: calculatorName('calorie-deficit', 'en') },
    ];
  }
  return [
    { href: CALCULATOR_PATHS.tdee.es, label: 'calculadora de TDEE' },
    { href: CALCULATOR_PATHS.protein.es, label: 'calculadora de proteínas' },
    { href: CALCULATOR_PATHS.macro.es, label: 'calculadora de macros' },
    { href: CALORIE_SCANNER_PATH.es, label: 'escáner de calorías con IA' },
    { href: CALCULATOR_PATHS.bmi.es, label: calculatorName('bmi', 'es') },
    { href: CALCULATOR_PATHS.sleep.es, label: calculatorName('sleep', 'es') },
    // calculatorName() is "Calculadora de peso saludable", not the anchor for this card.
    { href: CALCULATOR_PATHS['ideal-weight'].es, label: 'calculadora de peso ideal' },
    { href: CALCULATOR_PATHS['calorie-deficit'].es, label: calculatorName('calorie-deficit', 'es') },
  ];
}

export function homeToolsHub(language: HomeToolsLanguage): HomeToolLink {
  return { href: toolsIndexPath(language), label: ALL_TOOLS_LABEL[language] };
}
