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

export const CALORIES_BURNED_CARD: CalculatorCard = {
  vi: {
    name: 'Tính calo tiêu hao',
    summary:
      'Nhập cân nặng, chọn hoạt động và số phút để xem calo tiêu hao trong buổi tập và trong một giờ, tính từ giá trị MET của hoạt động đó.',
  },
  en: {
    name: 'Calories burned calculator',
    summary:
      'Enter your weight, pick an activity and the minutes to see the calories for the session and for an hour, worked from the activity’s MET value.',
  },
  es: {
    name: 'Calculadora de calorías quemadas',
    summary:
      'Introduce tu peso, elige una actividad y los minutos para ver las calorías de la sesión y de una hora, calculadas con el valor MET de la actividad.',
  },
  fr: {
    name: 'Calculateur de calories brûlées',
    summary:
      'Saisissez votre poids, choisissez une activité et la durée pour voir les calories de la séance et d’une heure, calculées à partir de la valeur MET de l’activité.',
  },
  de: {
    name: 'Kalorienverbrauch-Rechner',
    summary:
      'Gib dein Gewicht ein, wähle eine Aktivität und die Minuten und sieh den Verbrauch für die Einheit und für eine Stunde, berechnet aus dem MET-Wert der Aktivität.',
  },
  ja: {
    name: '消費カロリー計算',
    summary: '体重を入力し、運動の種類と時間を選ぶと、その運動の MET 値をもとに、1回分と1時間あたりの消費カロリーが分かります。',
  },
  zh: {
    name: '运动消耗热量计算器',
    summary: '输入体重，选择运动项目和时长，即可根据该运动的 MET 值算出这次运动和每小时的消耗热量。',
  },
  'zh-tw': zhTwCards['calories-burned'],
  ko: koCards['calories-burned'],
  th: thCards['calories-burned'],
  id: idCards['calories-burned'],
  ms: msCards['calories-burned'],
  ru: ruCards['calories-burned'],
  km: kmCards['calories-burned'],
  my: myCards['calories-burned'],
  ar: arCards['calories-burned'],
};
