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

export const HEART_RATE_ZONES_CARD: CalculatorCard = {
  vi: {
    name: 'Tính nhịp tim mục tiêu',
    summary:
      'Nhập tuổi để xem nhịp tim tối đa ước tính và vùng nhịp tim mục tiêu mức vừa và mức mạnh, thêm bản theo nhịp tim dự trữ nếu bạn biết nhịp tim lúc nghỉ.',
  },
  en: {
    name: 'Heart rate zone calculator',
    summary:
      'Enter your age to see estimated maximum heart rate and the moderate and vigorous target ranges, plus a heart rate reserve version if you know your resting rate.',
  },
  es: {
    name: 'Calculadora de zonas cardíacas',
    summary:
      'Introduce tu edad para ver la frecuencia cardíaca máxima estimada y los rangos objetivo moderado y vigoroso, y una versión con reserva cardíaca si conoces tu frecuencia en reposo.',
  },
  fr: {
    name: 'Calculateur de zones cardiaques',
    summary:
      'Saisissez votre âge pour voir la fréquence cardiaque maximale estimée et les plages cibles modérée et soutenue, avec une version par réserve cardiaque si vous connaissez votre fréquence au repos.',
  },
  de: {
    name: 'Herzfrequenz-Zonen-Rechner',
    summary:
      'Gib dein Alter ein und sieh die geschätzte maximale Herzfrequenz sowie die Zielbereiche für moderate und intensive Belastung, mit Herzfrequenzreserve, wenn du deinen Ruhepuls kennst.',
  },
  ja: {
    name: '心拍ゾーン計算',
    summary: '年齢を入力すると、推定最大心拍数と中強度・高強度の目標範囲が分かり、安静時心拍数が分かれば予備心拍数を使った結果も表示します。',
  },
  zh: {
    name: '心率区间计算器',
    summary: '输入年龄，查看估算最大心率以及中等强度和高强度的目标范围；如果知道静息心率，还会给出心率储备法的结果。',
  },
  'zh-tw': zhTwCards['heart-rate-zones'],
  ko: koCards['heart-rate-zones'],
  th: thCards['heart-rate-zones'],
  id: idCards['heart-rate-zones'],
  ms: msCards['heart-rate-zones'],
  ru: ruCards['heart-rate-zones'],
  km: kmCards['heart-rate-zones'],
  my: myCards['heart-rate-zones'],
  ar: arCards['heart-rate-zones'],
};
