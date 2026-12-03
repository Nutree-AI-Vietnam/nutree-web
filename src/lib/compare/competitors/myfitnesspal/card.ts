import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const MYFITNESSPAL_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế MyFitnessPal',
    summary: 'So sánh Nutree với MyFitnessPal về cách ghi bữa ăn, dưỡng chất, thiết bị kết nối và gói dùng, kèm những điểm MyFitnessPal mạnh hơn',
  },
  en: {
    name: 'MyFitnessPal alternative',
    summary: 'How Nutree compares with MyFitnessPal on logging, nutrients, device connections and plans, including where MyFitnessPal is stronger',
  },
  es: {
    name: 'Alternativa a MyFitnessPal',
    summary: 'Cómo se compara Nutree con MyFitnessPal en registro, nutrientes, conexión con dispositivos y planes, incluido en qué es más fuerte MyFitnessPal',
  },
  fr: {
    name: 'Alternative à MyFitnessPal',
    summary: 'Comment Nutree se compare à MyFitnessPal pour la saisie, les nutriments, les appareils connectés et les offres, avec les points où MyFitnessPal est plus solide',
  },
  de: {
    name: 'MyFitnessPal Alternative',
    summary: 'Wie Nutree im Vergleich mit MyFitnessPal bei Erfassung, Nährstoffen, Geräteanbindung und Tarifen abschneidet, auch dort, wo MyFitnessPal stärker ist',
  },
  ja: {
    name: 'MyFitnessPalの代わり',
    summary: '記録の方法、栄養素、機器との連携、プランでNutreeとMyFitnessPalを比べ、MyFitnessPalが優れている点も挙げます',
  },
  zh: {
    name: 'MyFitnessPal 替代应用',
    summary: '从记录方式、营养素、设备连接和方案等方面对比 Nutree 与 MyFitnessPal,并写出 MyFitnessPal 更强的地方',
  },
};
