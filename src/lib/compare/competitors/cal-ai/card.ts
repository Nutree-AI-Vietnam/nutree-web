import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const CAL_AI_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Cal AI',
    summary: 'Nutree đặt cạnh Cal AI về cách ghi bữa ăn, kết nối sức khỏe, ngôn ngữ và gói dùng, kèm những điểm Cal AI làm tốt hơn',
  },
  en: {
    name: 'Cal AI alternative',
    summary: 'How Nutree compares with Cal AI on logging, health connections, languages and plans, including what Cal AI does well',
  },
  es: {
    name: 'Alternativa a Cal AI',
    summary: 'Cómo se compara Nutree con Cal AI en registro, conexión con salud, idiomas y planes, incluido lo que Cal AI hace bien',
  },
  fr: {
    name: 'Alternative à Cal AI',
    summary: 'Comment Nutree se compare à Cal AI pour la saisie, les connexions santé, les langues et les offres, avec ce que Cal AI fait bien',
  },
  de: {
    name: 'Cal AI Alternative',
    summary: 'Wie Nutree im Vergleich mit Cal AI bei Erfassung, Gesundheitsanbindung, Sprachen und Tarifen abschneidet, auch dort, wo Cal AI punktet',
  },
  ja: {
    name: 'Cal AIの代わり',
    summary: '記録の方法、ヘルスデータ連携、対応言語、プランでNutreeとCal AIを比べ、Cal AIが得意なことも挙げます',
  },
  zh: {
    name: 'Cal AI 替代应用',
    summary: '从记录方式、健康数据连接、语言和方案等方面对比 Nutree 与 Cal AI,并写出 Cal AI 做得好的地方',
  },
};
