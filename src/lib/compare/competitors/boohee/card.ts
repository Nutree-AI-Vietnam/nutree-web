import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const BOOHEE_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  en: {
    name: 'Boohee alternative',
    summary: 'How Nutree compares with Boohee (薄荷健康), the Chinese weight-management app, including where Boohee is stronger',
  },
  zh: {
    name: '薄荷健康 替代应用',
    summary: '从食物数据库、记录方式、专业指导和方案等方面对比 Nutree 与薄荷健康,并写出薄荷健康更强的地方',
  },
};
