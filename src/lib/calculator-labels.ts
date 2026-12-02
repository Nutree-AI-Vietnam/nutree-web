import type { CalculatorLanguage, CalculatorTool } from './calculator-tools';

/**
 * Short name of each calculator in each language. It is the anchor text of every link to the
 * tool (footer, "other calculators" block), so each tool keeps one label per language and no two
 * tools share one (seo-process rule 4).
 */
export const CALCULATOR_LABELS: Record<CalculatorTool, Record<CalculatorLanguage, string>> = {
  tdee: {
    vi: 'Tính TDEE',
    en: 'TDEE calculator',
    es: 'Calculadora TDEE',
    fr: 'Calculateur TDEE',
    de: 'TDEE-Rechner',
    ja: 'TDEE計算',
    zh: 'TDEE 计算器',
  },
  bmi: {
    vi: 'Tính BMI',
    en: 'BMI calculator',
    es: 'Calculadora de IMC',
    fr: "Calculateur d'IMC",
    de: 'BMI-Rechner',
    ja: 'BMI計算',
    zh: 'BMI 计算器',
  },
  protein: {
    vi: 'Tính protein',
    en: 'Protein calculator',
    es: 'Calculadora de proteínas',
    fr: 'Calculateur de protéines',
    de: 'Proteinrechner',
    ja: 'タンパク質計算',
    zh: '蛋白质计算器',
  },
};

/** Heading of the "other calculators" block, in each language. */
export const RELATED_CALCULATORS_TITLE: Record<CalculatorLanguage, string> = {
  vi: 'Công cụ tính khác',
  en: 'Other calculators',
  es: 'Otras calculadoras',
  fr: 'Autres calculateurs',
  de: 'Weitere Rechner',
  ja: '他の計算ツール',
  zh: '其他计算器',
};
