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

export const BMR_CARD: CalculatorCard = {
  vi: {
    name: 'Tính BMR',
    summary: 'Xem năng lượng cơ thể dùng khi nghỉ theo ba công thức đặt cạnh nhau: Mifflin-St Jeor, Harris-Benedict hiệu chỉnh và Katch-McArdle.',
  },
  en: {
    name: 'BMR calculator',
    summary: 'See the energy your body uses at rest from three equations side by side: Mifflin-St Jeor, revised Harris-Benedict and Katch-McArdle.',
  },
  es: {
    name: 'Calculadora de TMB',
    summary: 'Mira la energía que gasta tu cuerpo en reposo con tres ecuaciones lado a lado: Mifflin-St Jeor, Harris-Benedict revisada y Katch-McArdle.',
  },
  fr: {
    name: 'Calculateur de métabolisme de base',
    summary: 'Voyez l’énergie dépensée au repos avec trois équations côte à côte : Mifflin-St Jeor, Harris-Benedict révisée et Katch-McArdle.',
  },
  de: {
    name: 'Grundumsatz-Rechner',
    summary: 'Sieh den Energieverbrauch in Ruhe nach drei Gleichungen nebeneinander: Mifflin-St Jeor, überarbeitete Harris-Benedict und Katch-McArdle.',
  },
  ja: {
    name: '基礎代謝計算',
    summary: '安静時に使うエネルギーを、ミフリン・セントジョール式、改訂ハリス・ベネディクト式、ケッチ・マカードル式の3つで並べて確認できます。',
  },
  zh: {
    name: '基础代谢率计算器',
    summary: '用三种公式并排查看身体静息时消耗的能量：Mifflin-St Jeor、修订版 Harris-Benedict 和 Katch-McArdle。',
  },
  'zh-tw': zhTwCards['bmr'],
  ko: koCards['bmr'],
  th: thCards['bmr'],
  id: idCards['bmr'],
  ms: msCards['bmr'],
  ru: ruCards['bmr'],
  km: kmCards['bmr'],
  my: myCards['bmr'],
  ar: arCards['bmr'],
};
