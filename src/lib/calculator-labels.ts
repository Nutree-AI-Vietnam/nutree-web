import type { CalculatorLanguage } from './calculator-tools';

/** Link text for the tools index ("all tools"), in each language. Per-tool names live in each tool's own copy. */
export const ALL_TOOLS_LABEL: Record<CalculatorLanguage, string> = {
  vi: 'Tất cả công cụ',
  en: 'All tools',
  es: 'Todas las herramientas',
  fr: 'Tous les outils',
  de: 'Alle Rechner',
  ja: 'すべてのツール',
  zh: '所有工具',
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
