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

export const BODY_FAT_CARD: CalculatorCard = {
  vi: {
    name: 'Tính tỷ lệ mỡ cơ thể',
    summary: 'Ước tính tỷ lệ mỡ cơ thể từ số đo cổ, eo và chiều cao bằng phương pháp chu vi của Hải quân Mỹ.',
  },
  en: {
    name: 'Body fat calculator',
    summary: 'Estimate body fat from neck, waist and height measurements with the US Navy circumference method.',
  },
  es: {
    name: 'Calculadora de grasa corporal',
    summary: 'Estima la grasa corporal a partir de las medidas de cuello, cintura y altura con el método de circunferencias de la Marina de Estados Unidos.',
  },
  fr: {
    name: 'Calculateur de masse grasse',
    summary: 'Estimez la masse grasse à partir du tour de cou, du tour de taille et de la taille avec la méthode des circonférences de la Marine américaine.',
  },
  de: {
    name: 'Körperfett-Rechner',
    summary: 'Schätze den Körperfettanteil aus Hals-, Taillenumfang und Körpergröße mit der Umfangsmethode der US Navy.',
  },
  ja: {
    name: '体脂肪率の計算',
    summary: '首回り・ウエスト・身長から、米海軍の周囲径法で体脂肪率を推定します。',
  },
  zh: {
    name: '体脂率计算器',
    summary: '根据颈围、腰围和身高，用美国海军围度法估算体脂率。',
  },
  'zh-tw': zhTwCards['body-fat'],
  ko: koCards['body-fat'],
  th: thCards['body-fat'],
  id: idCards['body-fat'],
  ms: msCards['body-fat'],
  ru: ruCards['body-fat'],
  km: kmCards['body-fat'],
  my: myCards['body-fat'],
  ar: arCards['body-fat'],
};
