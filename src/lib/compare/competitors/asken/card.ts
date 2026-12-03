import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const ASKEN_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  en: {
    name: 'asken alternative',
    summary: 'How Nutree compares with asken (あすけん), the Japanese diet app with dietitian-supervised advice, including where asken is stronger',
  },
  ja: {
    name: 'あすけんの代わりになるアプリ',
    summary: '管理栄養士監修のアドバイスで知られるあすけんとNutreeを、記録の方法、食事データ、プランで比べ、あすけんが優れている点も挙げます',
  },
};
