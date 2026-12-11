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
  'zh-tw': '所有工具',
  ko: '모든 도구',
  th: 'เครื่องมือทั้งหมด',
  id: 'Semua alat',
  ms: 'Semua alat',
  ru: 'Все инструменты',
  km: 'ឧបករណ៍ទាំងអស់',
  my: 'ကိရိယာအားလုံး',
  ar: 'كل الأدوات',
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
  'zh-tw': '其他計算器',
  ko: '다른 계산기',
  th: 'เครื่องคำนวณอื่น ๆ',
  id: 'Kalkulator lainnya',
  ms: 'Kalkulator lain',
  ru: 'Другие калькуляторы',
  km: 'ម៉ាស៊ីនគណនាផ្សេងទៀត',
  my: 'အခြားတွက်ချက်စက်များ',
  ar: 'حاسبات أخرى',
};
