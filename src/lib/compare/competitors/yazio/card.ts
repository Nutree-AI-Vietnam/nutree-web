import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const YAZIO_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Yazio',
    summary: 'So sánh Nutree với Yazio về nhịn ăn gián đoạn, công thức, thiết bị kết nối và ngôn ngữ, kèm những điểm Yazio mạnh hơn',
  },
  en: {
    name: 'Yazio alternative',
    summary: 'How Nutree compares with Yazio on fasting, recipes, device connections and languages, including where Yazio is stronger',
  },
  es: {
    name: 'Alternativa a Yazio',
    summary: 'Cómo se compara Nutree con Yazio en ayuno, recetas, conexión con dispositivos e idiomas, incluido en qué es más fuerte Yazio',
  },
  fr: {
    name: 'Alternative à Yazio',
    summary: 'Comment Nutree se compare à Yazio pour le jeûne, les recettes, les appareils connectés et les langues, avec les points où Yazio est plus solide',
  },
  de: {
    name: 'Yazio Alternative',
    summary: 'Wie Nutree im Vergleich mit Yazio bei Fasten, Rezepten, Geräteanbindung und Sprachen abschneidet, auch dort, wo Yazio stärker ist',
  },
  ja: {
    name: 'Yazioの代わり',
    summary: 'ファスティング、レシピ、機器との連携、対応言語でNutreeとYazioを比べ、Yazioが優れている点も挙げます',
  },
  zh: {
    name: 'Yazio 替代应用',
    summary: '从轻断食、食谱、设备连接和支持语言等方面对比 Nutree 与 Yazio,并写出 Yazio 更强的地方',
  },
};
