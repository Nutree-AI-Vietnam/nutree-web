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

export const PROTEIN_CARD: CalculatorCard = {
  vi: {
    name: "Tính protein",
    summary:
      "Ước tính lượng protein mỗi ngày theo cân nặng và nhóm của bạn, dựa trên các mốc g/kg có nguồn.",
  },
  en: {
    name: "Protein calculator",
    summary:
      "See a daily protein range for your body weight and group, based on sourced grams-per-kilogram values.",
  },
  es: {
    name: "Calculadora de proteínas",
    summary:
      "Consulta un rango diario de proteínas según tu peso y tu grupo, basado en valores de gramos por kilo con fuente.",
  },
  fr: {
    name: "Calculateur de protéines",
    summary:
      "Obtenez une plage de protéines par jour selon votre poids et votre groupe, d'après des valeurs en grammes par kilo sourcées.",
  },
  de: {
    name: "Proteinrechner",
    summary:
      "Sieh einen Tagesbereich für Protein nach Körpergewicht und Gruppe, basierend auf belegten Gramm-pro-Kilo-Werten.",
  },
  ja: {
    name: "タンパク質計算",
    summary:
      "体重とグループに応じた1日のタンパク質の目安を、出典付きのg/kgの値から確認できます。",
  },
  zh: {
    name: "蛋白质计算器",
    summary:
      "根据体重和人群类别，用有出处的每公斤克数参考值，查看每日蛋白质范围。",
  },
  'zh-tw': zhTwCards['protein'],
  ko: koCards['protein'],
  th: thCards['protein'],
  id: idCards['protein'],
  ms: msCards['protein'],
  ru: ruCards['protein'],
  km: kmCards['protein'],
  my: myCards['protein'],
  ar: arCards['protein'],
};
