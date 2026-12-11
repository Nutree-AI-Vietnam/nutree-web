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

export const WAIST_TO_HEIGHT_CARD: CalculatorCard = {
  vi: {
    name: 'Tính tỷ lệ vòng eo/chiều cao',
    summary: 'Chia vòng eo cho chiều cao để xem tỷ lệ và nhóm tương ứng theo hướng dẫn NICE, kèm thông điệp giữ vòng eo dưới một nửa chiều cao.',
  },
  en: {
    name: 'Waist-to-height ratio calculator',
    summary: 'Divide your waist by your height to see the ratio and its NICE band, with the message to keep your waist under half your height.',
  },
  es: {
    name: 'Calculadora del índice cintura-altura',
    summary: 'Divide tu cintura entre tu altura para ver el índice y su banda según NICE, con el mensaje de mantener la cintura por debajo de la mitad de tu altura.',
  },
  fr: {
    name: 'Calculateur du rapport taille/hauteur',
    summary: 'Divisez votre tour de taille par votre taille pour voir le rapport et sa catégorie selon le NICE, avec le message de garder le tour de taille sous la moitié de la taille.',
  },
  de: {
    name: 'Taille-Größe-Verhältnis-Rechner',
    summary: 'Teile deinen Taillenumfang durch deine Körpergröße und sieh das Verhältnis samt NICE-Bereich, mit der Botschaft, die Taille unter der Hälfte der Größe zu halten.',
  },
  ja: {
    name: 'ウエスト身長比の計算',
    summary: 'ウエストを身長で割って比とNICEの区分を確認し、ウエストを身長の半分未満に保つという目安も示します。',
  },
  zh: {
    name: '腰高比计算器',
    summary: '用腰围除以身高，查看比值及其对应的 NICE 分档，并给出把腰围保持在身高一半以下的提示。',
  },
  'zh-tw': zhTwCards['waist-to-height'],
  ko: koCards['waist-to-height'],
  th: thCards['waist-to-height'],
  id: idCards['waist-to-height'],
  ms: msCards['waist-to-height'],
  ru: ruCards['waist-to-height'],
  km: kmCards['waist-to-height'],
  my: myCards['waist-to-height'],
  ar: arCards['waist-to-height'],
};
