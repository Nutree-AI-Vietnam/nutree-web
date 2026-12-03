import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const CRONOMETER_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Cronometer',
    summary: 'Nutree đặt cạnh Cronometer về độ sâu dưỡng chất, cách ghi bữa ăn, nền tảng và gói dùng, kèm những điểm Cronometer mạnh hơn',
  },
  en: {
    name: 'Cronometer alternative',
    summary: 'How Nutree compares with Cronometer on nutrient depth, logging, platforms and plans, including where Cronometer is stronger',
  },
  es: {
    name: 'Alternativa a Cronometer',
    summary: 'Cómo se compara Nutree con Cronometer en profundidad de nutrientes, registro, plataformas y planes, incluido en qué es más fuerte Cronometer',
  },
  fr: {
    name: 'Alternative à Cronometer',
    summary: 'Comment Nutree se compare à Cronometer pour la finesse des nutriments, la saisie, les plateformes et les offres, avec les points où Cronometer est plus solide',
  },
  de: {
    name: 'Cronometer Alternative',
    summary: 'Wie Nutree im Vergleich mit Cronometer bei Nährstofftiefe, Erfassung, Plattformen und Tarifen abschneidet, auch dort, wo Cronometer stärker ist',
  },
  ja: {
    name: 'Cronometerの代わり',
    summary: '栄養素の細かさ、記録の方法、対応プラットフォーム、プランでNutreeとCronometerを比べ、Cronometerが優れている点も挙げます',
  },
  zh: {
    name: 'Cronometer 替代应用',
    summary: '从营养素细致程度、记录方式、平台和方案等方面对比 Nutree 与 Cronometer,并写出 Cronometer 更强的地方',
  },
};
