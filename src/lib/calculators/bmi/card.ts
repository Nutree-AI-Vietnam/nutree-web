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

export const BMI_CARD: CalculatorCard = {
  vi: {
    name: "Tính BMI",
    summary:
      "Tính chỉ số khối cơ thể từ chiều cao và cân nặng, xem nhóm theo WHO và khoảng cân nặng tương ứng với chiều cao.",
  },
  en: {
    name: "BMI calculator",
    summary:
      "Work out your body mass index from height and weight and see its WHO adult category.",
  },
  es: {
    name: "Calculadora de IMC",
    summary:
      "Calcula tu índice de masa corporal a partir de la estatura y el peso y consulta su categoría según la OMS.",
  },
  fr: {
    name: "Calculateur d'IMC",
    summary:
      "Calculez votre indice de masse corporelle à partir de la taille et du poids et consultez sa catégorie selon l'OMS.",
  },
  de: {
    name: "BMI-Rechner",
    summary:
      "Berechne deinen Body-Mass-Index aus Größe und Gewicht und sieh die WHO-Kategorie für Erwachsene.",
  },
  ja: {
    name: "BMI計算",
    summary:
      "身長と体重からBMIを計算し、WHOの成人区分を確認できます。",
  },
  zh: {
    name: "BMI 计算器",
    summary:
      "根据身高和体重计算体质指数（BMI），并查看世卫组织的成人分类。",
  },
  'zh-tw': zhTwCards['bmi'],
  ko: koCards['bmi'],
  th: thCards['bmi'],
  id: idCards['bmi'],
  ms: msCards['bmi'],
  ru: ruCards['bmi'],
  km: kmCards['bmi'],
  my: myCards['bmi'],
  ar: arCards['bmi'],
};
