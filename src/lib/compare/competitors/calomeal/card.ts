import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const CALOMEAL_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  en: {
    name: 'Calomeal alternative',
    summary: 'How Nutree compares with Calomeal (カロミル), the Japanese calorie and nutrient app, including where Calomeal is stronger',
  },
  ja: {
    name: 'カロミルの代わりになるアプリ',
    summary: '栄養素の細かな表示と日本の食事データが特長のカロミルとNutreeを、記録の方法とプランで比べ、カロミルが優れている点も挙げます',
  },
};
