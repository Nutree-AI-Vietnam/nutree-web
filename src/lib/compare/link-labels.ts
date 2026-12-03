import type { CompareLanguage } from './registry';

/**
 * Link text for the comparison index, in each language. Kept apart from `labels.ts` because the
 * footer (in every page's client bundle) needs only this, not the seven-language page wording.
 */
export const COMPARE_LINK_LABEL: Record<CompareLanguage, string> = {
  vi: 'So sánh ứng dụng',
  en: 'App comparisons',
  es: 'Comparativas de apps',
  fr: 'Comparatifs d’applis',
  de: 'App-Vergleiche',
  ja: 'アプリの比較',
  zh: '应用对比',
};

/** One sentence before the link on the tools index page. */
export const COMPARE_TOOLS_PROMPT: Record<CompareLanguage, string> = {
  vi: 'Đang cân nhắc một ứng dụng theo dõi dinh dưỡng khác?',
  en: 'Weighing up another nutrition app?',
  es: '¿Estás valorando otra app de nutrición?',
  fr: 'Vous hésitez avec une autre appli de nutrition ?',
  de: 'Du überlegst, eine andere Ernährungs-App zu nutzen?',
  ja: '他の栄養管理アプリと迷っていますか?',
  zh: '正在比较其他营养管理应用?',
};
