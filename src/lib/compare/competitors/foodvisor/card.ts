import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const FOODVISOR_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Foodvisor',
    summary: 'So sánh Nutree với Foodvisor, ứng dụng dinh dưỡng của Pháp, về cách ghi bữa ăn, theo dõi nhịn ăn gián đoạn, ngôn ngữ và gói dùng, kèm những điểm Foodvisor mạnh hơn',
  },
  en: {
    name: 'Foodvisor alternative',
    summary: 'How Nutree compares with Foodvisor, the French nutrition app, on logging, intermittent fasting, languages and plans, including where Foodvisor is stronger',
  },
  es: {
    name: 'Alternativa a Foodvisor',
    summary: 'Cómo se compara Nutree con Foodvisor, la app de nutrición francesa, en registro, ayuno intermitente, idiomas y planes, incluido en qué es más fuerte Foodvisor',
  },
  fr: {
    name: 'Alternative à Foodvisor',
    summary: 'Comment Nutree se compare à Foodvisor pour la saisie des repas, le jeûne intermittent, les langues et les offres, avec les points où Foodvisor est plus solide',
  },
  de: {
    name: 'Foodvisor Alternative',
    summary: 'Wie Nutree im Vergleich mit Foodvisor, der französischen Ernährungs-App, bei Erfassung, intermittierendem Fasten, Sprachen und Tarifen abschneidet, auch dort, wo Foodvisor stärker ist',
  },
  ja: {
    name: 'Foodvisorの代わり',
    summary: 'フランス発の栄養アプリFoodvisorとNutreeを、記録の方法、断食プログラム、対応言語、プランで比べ、Foodvisorが優れている点も挙げます',
  },
  zh: {
    name: 'Foodvisor 替代应用',
    summary: '从记录方式、轻断食、应用语言和方案等方面对比 Nutree 与法国营养应用 Foodvisor,并写出 Foodvisor 更强的地方',
  },
};
