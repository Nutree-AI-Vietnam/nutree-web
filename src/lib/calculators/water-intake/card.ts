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

export const WATER_INTAKE_CARD: CalculatorCard = {
  vi: {
    name: 'Tính lượng nước',
    summary: 'Xem lượng nước tổng cộng mỗi ngày theo EFSA và Viện Hàn lâm Quốc gia Hoa Kỳ đặt cạnh nhau, đổi sang lít và ly.',
  },
  en: {
    name: 'Water intake calculator',
    summary: 'See the adequate total water a day from EFSA and the US National Academies side by side, in litres and glasses.',
  },
  es: {
    name: 'Calculadora de ingesta de agua',
    summary: 'Mira la ingesta adecuada de agua total al día según la EFSA y las Academias Nacionales de Estados Unidos, lado a lado, en litros y vasos.',
  },
  fr: {
    name: 'Calculateur d\'apport en eau',
    summary: 'Voyez l’apport adéquat en eau totale par jour selon l’EFSA et les National Academies américaines, côte à côte, en litres et en verres.',
  },
  de: {
    name: 'Wasserbedarf-Rechner',
    summary: 'Sieh die angemessene Gesamtwasserzufuhr pro Tag nach EFSA und den US-amerikanischen National Academies nebeneinander, in Litern und Gläsern.',
  },
  ja: {
    name: '水分摂取量計算',
    summary: 'EFSAと米国ナショナル・アカデミーズが示す1日の水分の目安量（総水分）を並べて、リットルとコップ数で確認できます。',
  },
  zh: {
    name: '饮水量计算器',
    summary: '并排查看欧洲食品安全局和美国国家科学院给出的每日总水分适宜摄入量，并换算成升和杯数。',
  },
  'zh-tw': zhTwCards['water-intake'],
  ko: koCards['water-intake'],
  th: thCards['water-intake'],
  id: idCards['water-intake'],
  ms: msCards['water-intake'],
  ru: ruCards['water-intake'],
  km: kmCards['water-intake'],
  my: myCards['water-intake'],
  ar: arCards['water-intake'],
};
