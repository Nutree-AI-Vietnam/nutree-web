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

export const MICRONUTRIENT_CARD: CalculatorCard = {
  vi: {
    name: 'Tính vi chất',
    summary:
      'Xem mục tiêu sắt, chất xơ, kali và mức tối đa natri, đường thêm theo tuổi và giới, cùng các vitamin và khoáng chất khác',
  },
  en: {
    name: 'Micronutrient calculator',
    summary:
      'See daily iron, fiber and potassium, a sodium and added-sugar maximum, and the other vitamins and minerals, by age and sex',
  },
  es: {
    name: 'Calculadora de micronutrientes',
    summary:
      'Consulta el hierro, la fibra y el potasio diarios, un máximo de sodio y azúcar añadido, y el resto de vitaminas y minerales, según edad y sexo',
  },
  fr: {
    name: 'Calculateur de micronutriments',
    summary:
      'Voyez le fer, les fibres et le potassium par jour, un maximum de sodium et de sucres ajoutés, et les autres vitamines et minéraux, selon l’âge et le sexe',
  },
  de: {
    name: 'Mikronährstoff-Rechner',
    summary:
      'Sieh tägliches Eisen, Ballaststoffe und Kalium, ein Maximum für Natrium und zugesetzten Zucker und die übrigen Vitamine und Mineralstoffe nach Alter und Geschlecht',
  },
  ja: {
    name: '微量栄養素の計算',
    summary: '年齢と性別から、鉄・食物繊維・カリウムの1日の目安と、ナトリウムと添加糖の上限、その他のビタミンとミネラルを確認できます',
  },
  zh: {
    name: '微量营养素计算器',
    summary: '按年龄和性别查看每日铁、膳食纤维和钾，以及钠和添加糖的上限，还有其他维生素和矿物质',
  },
  'zh-tw': zhTwCards.micronutrients,
  ko: koCards.micronutrients,
  th: thCards.micronutrients,
  id: idCards.micronutrients,
  ms: msCards.micronutrients,
  ru: ruCards.micronutrients,
  km: kmCards.micronutrients,
  my: myCards.micronutrients,
  ar: arCards.micronutrients,
};
