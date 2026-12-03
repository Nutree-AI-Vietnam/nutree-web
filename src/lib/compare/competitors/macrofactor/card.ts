import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const MACROFACTOR_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế MacroFactor',
    summary: 'So sánh cách Nutree và MacroFactor đặt mục tiêu calo, ghi bữa ăn và kết nối ứng dụng sức khỏe, kèm điểm MacroFactor mạnh hơn',
  },
  en: {
    name: 'MacroFactor alternative',
    summary: 'How Nutree and MacroFactor set calorie targets, log meals and connect to health apps, including where MacroFactor is stronger',
  },
  es: {
    name: 'Alternativa a MacroFactor',
    summary: 'Cómo fijan Nutree y MacroFactor los objetivos de calorías, registran las comidas y se conectan a apps de salud, incluido en qué es más fuerte MacroFactor',
  },
  fr: {
    name: 'Alternative à MacroFactor',
    summary: 'Comment Nutree et MacroFactor fixent les objectifs de calories, saisissent les repas et se relient aux apps santé, avec les points forts de MacroFactor',
  },
  de: {
    name: 'MacroFactor Alternative',
    summary: 'Wie Nutree und MacroFactor Kalorienziele festlegen, Mahlzeiten erfassen und Gesundheits-Apps anbinden, auch dort, wo MacroFactor stärker ist',
  },
  ja: {
    name: 'MacroFactorの代わり',
    summary: '目標カロリーの決め方、食事の記録、ヘルスアプリとの連携でNutreeとMacroFactorを比べ、MacroFactorが優れている点も挙げます',
  },
  zh: {
    name: 'MacroFactor 替代应用',
    summary: '对比 Nutree 与 MacroFactor 设定热量目标、记录饮食和连接健康应用的方式,并写出 MacroFactor 更强的地方',
  },
};
