import type { CompareLanguage, CompetitorCard } from '../../types';

/**
 * Name and one-sentence summary for the index, in each language this competitor has a page in.
 * The summaries write "Lose It" without the exclamation mark: the shared test that checks a card
 * summary is one sentence treats "!" followed by more text as a sentence end.
 */
export const LOSE_IT_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Lose It!',
    summary: 'Nutree đặt cạnh Lose It về cách ghi bữa ăn, theo dõi sức khỏe, thiết bị kết nối và gói dùng, kèm những điểm Lose It mạnh hơn',
  },
  en: {
    name: 'Lose It! alternative',
    summary: 'How Nutree compares with Lose It on logging, health tracking, device syncs and plans, including where Lose It is stronger',
  },
  es: {
    name: 'Alternativa a Lose It!',
    summary: 'Cómo se compara Nutree con Lose It en registro, seguimiento de salud, sincronización y planes, incluido en qué es más fuerte Lose It',
  },
  fr: {
    name: 'Alternative à Lose It!',
    summary: 'Comment Nutree se compare à Lose It pour la saisie, le suivi santé, les synchronisations et les offres, avec les points où Lose It est plus solide',
  },
  de: {
    name: 'Lose It! Alternative',
    summary: 'Wie Nutree im Vergleich mit Lose It bei Erfassung, Gesundheitstracking, Synchronisation und Tarifen abschneidet, auch dort, wo Lose It stärker ist',
  },
  ja: {
    name: 'Lose It!の代わり',
    summary: '記録の方法、健康データの管理、機器との連携、プランでNutreeとLose Itを比べ、Lose Itが優れている点も挙げます',
  },
  zh: {
    name: 'Lose It! 替代应用',
    summary: '从记录方式、健康数据管理、设备同步和方案等方面对比 Nutree 与 Lose It,并写出 Lose It 更强的地方',
  },
};
