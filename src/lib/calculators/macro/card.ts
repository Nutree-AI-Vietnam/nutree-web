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

export const MACRO_CARD: CalculatorCard = {
  vi: {
    name: 'Tính macro',
    summary: 'Chia calo mỗi ngày thành gam đạm, tinh bột và chất béo theo mục tiêu, rồi so với khoảng dành cho người trưởng thành.',
  },
  en: {
    name: 'Macro calculator',
    summary: 'Split your daily calories into grams of protein, carbohydrate and fat for your goal and check each against the adult ranges.',
  },
  es: {
    name: 'Calculadora de macros',
    summary: 'Reparte tus calorías diarias en gramos de proteínas, hidratos y grasas según tu objetivo y compáralos con los rangos para adultos.',
  },
  fr: {
    name: 'Calculateur de macros',
    summary: 'Répartissez vos calories quotidiennes en grammes de protéines, glucides et lipides selon votre objectif et comparez-les aux plages pour adultes.',
  },
  de: {
    name: 'Makro-Rechner',
    summary: 'Verteile deine Tageskalorien nach Ziel auf Gramm Eiweiß, Kohlenhydrate und Fett und vergleiche jedes mit den Bereichen für Erwachsene.',
  },
  ja: {
    name: 'マクロ計算',
    summary: '1日のカロリーを目的に合わせてタンパク質・炭水化物・脂質のグラム数に分け、成人向けの範囲と照らし合わせます。',
  },
  zh: {
    name: '宏量营养素计算器',
    summary: '按目标把每日热量分成蛋白质、碳水化合物和脂肪的克数，并与成年人的参考范围对照。',
  },
  'zh-tw': zhTwCards['macro'],
  ko: koCards['macro'],
  th: thCards['macro'],
  id: idCards['macro'],
  ms: msCards['macro'],
  ru: ruCards['macro'],
  km: kmCards['macro'],
  my: myCards['macro'],
  ar: arCards['macro'],
};
