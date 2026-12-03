import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const LIFESUM_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Lifesum',
    summary: 'So sánh Nutree với Lifesum về kế hoạch ăn, nhịn ăn, thiết bị kết nối và ngôn ngữ, kèm những điểm Lifesum mạnh hơn',
  },
  en: {
    name: 'Lifesum alternative',
    summary: 'How Nutree compares with Lifesum on meal plans, fasting, device connections and languages, including where Lifesum is stronger',
  },
  es: {
    name: 'Alternativa a Lifesum',
    summary: 'Cómo se compara Nutree con Lifesum en planes de comidas, ayuno, conexión con dispositivos e idiomas, incluido en qué es más fuerte Lifesum',
  },
  fr: {
    name: 'Alternative à Lifesum',
    summary: 'Comment Nutree se compare à Lifesum pour les plans de repas, le jeûne, les appareils connectés et les langues, avec les points où Lifesum est plus solide',
  },
  de: {
    name: 'Lifesum Alternative',
    summary: 'Wie Nutree im Vergleich mit Lifesum bei Ernährungsplänen, Fasten, Geräteanbindung und Sprachen abschneidet, auch dort, wo Lifesum stärker ist',
  },
  ja: {
    name: 'Lifesumの代わり',
    summary: '食事プラン、ファスティング、機器との連携、対応言語でNutreeとLifesumを比べ、Lifesumが優れている点も挙げます',
  },
  zh: {
    name: 'Lifesum 替代应用',
    summary: '从饮食计划、轻断食、设备连接和支持语言等方面对比 Nutree 与 Lifesum,并写出 Lifesum 更强的地方',
  },
};
