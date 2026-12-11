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

/**
 * The TDEE page keeps its older copy shape in `tdee-content.ts`. What the shared pages need on top
 * of it (a short link label and a one-sentence description) lives here, so that copy stays as it was.
 */
export const TDEE_CARD: CalculatorCard = {
  vi: {
    name: 'Tính TDEE',
    summary: 'Ước tính calo cơ thể đốt mỗi ngày và mục tiêu calo theo công thức Mifflin-St Jeor.',
  },
  en: {
    name: 'TDEE calculator',
    summary: 'Estimate the calories you burn in a day and a daily target with the Mifflin-St Jeor equation.',
  },
  es: {
    name: 'Calculadora TDEE',
    summary: 'Estima las calorías que gastas al día y un objetivo diario con la ecuación de Mifflin-St Jeor.',
  },
  fr: {
    name: 'Calculateur TDEE',
    summary: "Estimez les calories que vous dépensez par jour et un objectif quotidien avec l'équation de Mifflin-St Jeor.",
  },
  de: {
    name: 'TDEE-Rechner',
    summary: 'Schätze deinen Tagesverbrauch an Kalorien und ein Tagesziel mit der Mifflin-St-Jeor-Gleichung.',
  },
  ja: {
    name: 'TDEE計算',
    summary: 'ミフリン・セントジョール式で、1日の消費カロリーと目標カロリーの目安を計算します。',
  },
  zh: {
    name: 'TDEE 计算器',
    summary: '用 Mifflin-St Jeor 公式估算每日消耗的热量和目标热量。',
  },
  'zh-tw': zhTwCards['tdee'],
  ko: koCards['tdee'],
  th: thCards['tdee'],
  id: idCards['tdee'],
  ms: msCards['tdee'],
  ru: ruCards['tdee'],
  km: kmCards['tdee'],
  my: myCards['tdee'],
  ar: arCards['tdee'],
};
