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

export const IDEAL_WEIGHT_CARD: CalculatorCard = {
  vi: {
    name: 'Tính cân nặng lý tưởng',
    summary: 'Xem khoảng cân nặng ứng với BMI 18,5–24,9 theo chiều cao của bạn, kèm bốn công thức kinh điển như ước tính lịch sử.',
  },
  en: {
    name: 'Healthy weight range calculator',
    summary: 'See the weight range that matches the WHO healthy BMI range at your height, next to four classic ideal weight formulas as historical estimates.',
  },
  es: {
    name: 'Calculadora de peso saludable',
    summary: 'Consulta el rango de peso que corresponde a un IMC de 18,5–24,9 para tu altura, junto con cuatro fórmulas clásicas de peso ideal como estimaciones históricas.',
  },
  fr: {
    name: 'Calculateur de poids santé',
    summary: 'Consultez la plage de poids qui correspond à un IMC de 18,5–24,9 pour votre taille, à côté de quatre formules classiques de poids idéal présentées comme des estimations historiques.',
  },
  de: {
    name: 'Gesunder-Gewichtsbereich-Rechner',
    summary: 'Sieh den Gewichtsbereich, der bei deiner Größe einem BMI von 18,5–24,9 entspricht, neben vier klassischen Idealgewicht-Formeln als historische Schätzungen.',
  },
  ja: {
    name: '適正体重の範囲の計算',
    summary: '身長からBMIの正常範囲に当たる体重の範囲を示し、昔から使われる4つの標準体重式を歴史的な推定値として並べます。',
  },
  zh: {
    name: '健康体重范围计算器',
    summary: '按身高查看对应 BMI 正常范围的体重范围，并列出四个经典理想体重公式作为历史估算。',
  },
  'zh-tw': zhTwCards['ideal-weight'],
  ko: koCards['ideal-weight'],
  th: thCards['ideal-weight'],
  id: idCards['ideal-weight'],
  ms: msCards['ideal-weight'],
  ru: ruCards['ideal-weight'],
  km: kmCards['ideal-weight'],
  my: myCards['ideal-weight'],
  ar: arCards['ideal-weight'],
};
