import type { CalculatorCard } from '../types';
import { cards as zhTwCards } from '../../locales/zh-tw/cards';
import { cards as koCards } from '../../locales/ko/cards';
import { cards as thCards } from '../../locales/th/cards';
import { cards as idCards } from '../../locales/id/cards';
import { cards as msCards } from '../../locales/ms/cards';
import { cards as ruCards } from '../../locales/ru/cards';
import { cards as kmCards } from '../../locales/km/cards';
import { cards as myCards } from '../../locales/my/cards';
import { cards as arCards } from '../../locales/ar/cards';

export const CALORIE_DEFICIT_CARD: CalculatorCard = {
  vi: {
    name: 'Tính thâm hụt calo',
    summary: 'Chọn tốc độ giảm để xem calo duy trì, mức thâm hụt mỗi ngày và mục tiêu calo còn lại.',
  },
  en: {
    name: 'Calorie deficit calculator',
    summary: 'Pick a pace to see your maintenance calories, the daily deficit and the daily target it leaves.',
  },
  es: {
    name: 'Calculadora de déficit calórico',
    summary: 'Elige un ritmo para ver tus calorías de mantenimiento, el déficit diario y el objetivo diario que resulta.',
  },
  fr: {
    name: 'Calculateur de déficit calorique',
    summary: 'Choisissez un rythme pour voir vos calories de maintien, le déficit quotidien et la cible quotidienne qui en résulte.',
  },
  de: {
    name: 'Kaloriendefizit-Rechner',
    summary: 'Wähle ein Tempo und sieh Erhaltungsbedarf, tägliches Defizit und das daraus folgende Tagesziel.',
  },
  ja: {
    name: '減量カロリー計算',
    summary: 'ペースを選ぶと、維持カロリー、1日の不足分、そこから得られる1日の目標カロリーが分かります。',
  },
  zh: {
    name: '热量缺口计算器',
    summary: '选择减重速度，查看维持热量、每日热量缺口和由此得到的每日目标热量。',
  },
  'zh-tw': zhTwCards['calorie-deficit'],
  ko: koCards['calorie-deficit'],
  th: thCards['calorie-deficit'],
  id: idCards['calorie-deficit'],
  ms: msCards['calorie-deficit'],
  ru: ruCards['calorie-deficit'],
  km: kmCards['calorie-deficit'],
  my: myCards['calorie-deficit'],
  ar: arCards['calorie-deficit'],
};
