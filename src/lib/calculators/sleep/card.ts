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

export const SLEEP_CARD: CalculatorCard = {
  vi: {
    name: 'Tính giờ ngủ',
    summary:
      'Chọn nhóm tuổi, nhập giờ cần thức dậy hoặc giờ định đi ngủ để xem các mốc giờ khớp với thời lượng ngủ được khuyến nghị, có thể xem thêm theo chu kỳ khoảng 90 phút.',
  },
  en: {
    name: 'Sleep calculator',
    summary:
      'Choose an age group and enter a wake-up time or bedtime to see times that fit the recommended sleep duration, with optional 90-minute cycles for adults.',
  },
  es: {
    name: 'Calculadora de sueño',
    summary:
      'Elige un grupo de edad e introduce la hora de despertar o de acostarte para ver horas que encajan con la duración de sueño recomendada, con ciclos opcionales de 90 minutos para adultos.',
  },
  fr: {
    name: 'Calculateur de sommeil',
    summary:
      'Choisissez une tranche d’âge et saisissez l’heure de réveil ou de coucher pour voir les horaires qui correspondent à la durée de sommeil recommandée, avec des cycles de 90 minutes en option pour les adultes.',
  },
  de: {
    name: 'Schlafrechner',
    summary:
      'Wähle eine Altersgruppe und gib Aufstehzeit oder Schlafenszeit ein, um Zeiten zu sehen, die zur empfohlenen Schlafdauer passen, für Erwachsene auch mit 90-Minuten-Zyklen.',
  },
  ja: {
    name: '睡眠時間計算',
    summary: '年齢区分と起床時刻または就寝時刻を入力すると、推奨される睡眠時間に合う時刻が分かり、成人では約90分の周期での表示もできます。',
  },
  zh: {
    name: '睡眠时间计算器',
    summary: '选择年龄段并输入起床时间或入睡时间，即可看到符合推荐睡眠时长的时间点，成年人还可选择按约 90 分钟周期查看。',
  },
  'zh-tw': zhTwCards['sleep'],
  ko: koCards['sleep'],
  th: thCards['sleep'],
  id: idCards['sleep'],
  ms: msCards['sleep'],
  ru: ruCards['sleep'],
  km: kmCards['sleep'],
  my: myCards['sleep'],
  ar: arCards['sleep'],
};
