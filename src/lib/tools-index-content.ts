import { toolsIndexAlternates, TOOLS_INDEX_PATHS, type CalculatorGroup } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { toolsIndex as zhTwToolsIndex } from './locales/zh-tw/tools-index';
import { toolsIndex as koToolsIndex } from './locales/ko/tools-index';
import { toolsIndex as thToolsIndex } from './locales/th/tools-index';
import { toolsIndex as idToolsIndex } from './locales/id/tools-index';
import { toolsIndex as msToolsIndex } from './locales/ms/tools-index';
import { toolsIndex as ruToolsIndex } from './locales/ru/tools-index';
import { toolsIndex as kmToolsIndex } from './locales/km/tools-index';
import { toolsIndex as myToolsIndex } from './locales/my/tools-index';
import { toolsIndex as arToolsIndex } from './locales/ar/tools-index';

/** The tools index in each language. The cards come from the registry; only this page copy is here. */
export interface ToolsIndexCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  groups: Record<CalculatorGroup, string>;
  /** Health note under the cards: estimates, not medical advice, who should ask a professional. */
  note: string;
}

export const TOOLS_INDEX_PATH: Record<HomeLanguage, string> = TOOLS_INDEX_PATHS;
export const TOOLS_INDEX_LANGUAGE_ALTERNATES: Record<string, string> = toolsIndexAlternates();

export const TOOLS_INDEX_COPY: Record<HomeLanguage, ToolsIndexCopy> = {
  vi: {
    metaTitle: 'Công cụ tính dinh dưỡng và sức khỏe | Nutree',
    metaDescription:
      'Các công cụ tính về năng lượng và cân nặng, số đo cơ thể, vận động, giấc ngủ và nước uống. Mỗi công cụ nêu rõ cách tính, giới hạn và nguồn tham khảo.',
    h1: 'Công cụ tính dinh dưỡng và sức khỏe',
    intro: 'Chọn một công cụ để bắt đầu. Mỗi công cụ chạy ngay trên trình duyệt của bạn và nêu rõ cách tính, giới hạn và nguồn.',
    groups: {
      energy: 'Năng lượng và cân nặng',
      body: 'Số đo cơ thể',
      lifestyle: 'Vận động, giấc ngủ và nước uống',
    },
    note: 'Kết quả chỉ là ước tính chung, không phải lời khuyên y tế. Nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống, hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng.',
  },
  en: {
    metaTitle: 'Health and nutrition calculators | Nutree',
    metaDescription:
      'Calculators for energy and weight, body measurements, activity, sleep and hydration. Each one explains how it is calculated, its limits and its sources.',
    h1: 'Health and nutrition calculators',
    intro: 'Pick a calculator to start. Each one runs in your browser and explains how it is calculated, its limits and its sources.',
    groups: {
      energy: 'Energy and weight',
      body: 'Body measurements',
      lifestyle: 'Activity, sleep and hydration',
    },
    note: 'Results are general estimates, not medical advice. If you are pregnant, under 18, have a medical condition or a history of an eating disorder, ask a doctor or a registered dietitian.',
  },
  es: {
    metaTitle: 'Calculadoras de salud y nutrición | Nutree',
    metaDescription:
      'Calculadoras de energía y peso, medidas corporales, actividad, sueño e hidratación. Cada una explica cómo calcula, sus límites y sus fuentes.',
    h1: 'Calculadoras de salud y nutrición',
    intro: 'Elige una calculadora para empezar. Cada una funciona en tu navegador y explica cómo calcula, sus límites y sus fuentes.',
    groups: {
      energy: 'Energía y peso',
      body: 'Medidas corporales',
      lifestyle: 'Actividad, sueño e hidratación',
    },
    note: 'Los resultados son estimaciones generales, no consejo médico. Si estás embarazada, eres menor de 18 años, tienes una enfermedad o has tenido un trastorno de la conducta alimentaria, consulta con un médico o un dietista-nutricionista.',
  },
  fr: {
    metaTitle: 'Calculateurs de santé et de nutrition | Nutree',
    metaDescription:
      'Calculateurs d’énergie et de poids, de mesures corporelles, d’activité, de sommeil et d’hydratation. Chacun explique son calcul, ses limites et ses sources.',
    h1: 'Calculateurs de santé et de nutrition',
    intro: 'Choisissez un calculateur pour commencer. Chacun fonctionne dans votre navigateur et explique son calcul, ses limites et ses sources.',
    groups: {
      energy: 'Énergie et poids',
      body: 'Mesures corporelles',
      lifestyle: 'Activité, sommeil et hydratation',
    },
    note: 'Les résultats sont des estimations générales, pas un avis médical. Si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire, demandez l’avis d’un médecin ou d’un diététicien.',
  },
  de: {
    metaTitle: 'Rechner für Gesundheit und Ernährung | Nutree',
    metaDescription:
      'Rechner zu Energie und Gewicht, Körpermaßen, Aktivität, Schlaf und Flüssigkeit. Jeder erklärt seine Berechnung, seine Grenzen und seine Quellen.',
    h1: 'Rechner für Gesundheit und Ernährung',
    intro: 'Wähle einen Rechner, um zu starten. Jeder läuft in deinem Browser und erklärt seine Berechnung, seine Grenzen und seine Quellen.',
    groups: {
      energy: 'Energie und Gewicht',
      body: 'Körpermaße',
      lifestyle: 'Aktivität, Schlaf und Flüssigkeit',
    },
    note: 'Die Ergebnisse sind allgemeine Schätzungen, keine medizinische Beratung. Wenn du schwanger oder unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest, frage eine Ärztin, einen Arzt oder eine Ernährungsfachkraft.',
  },
  ja: {
    metaTitle: '健康・栄養の計算ツール一覧 | Nutree',
    metaDescription:
      'エネルギーと体重、体の計測、活動・睡眠・水分に関する計算ツールの一覧です。各ツールで計算方法、限界、出典を説明しています。',
    h1: '健康・栄養の計算ツール',
    intro: 'ツールを選んで始めましょう。どのツールもブラウザ上で動作し、計算方法、限界、出典を説明しています。',
    groups: {
      energy: 'エネルギーと体重',
      body: '体の計測',
      lifestyle: '活動・睡眠・水分',
    },
    note: '結果は一般的な目安であり、医学的助言ではありません。妊娠中の方、18歳未満の方、病気のある方、摂食障害の経験がある方は、医師または管理栄養士に相談してください。',
  },
  zh: {
    metaTitle: '健康与营养计算器 | Nutree',
    metaDescription: '涵盖能量与体重、身体测量、活动、睡眠与饮水的计算器。每个计算器都说明计算方法、局限和来源。',
    h1: '健康与营养计算器',
    intro: '选择一个计算器开始。每个计算器都在你的浏览器中运行，并说明计算方法、局限和来源。',
    groups: {
      energy: '能量与体重',
      body: '身体测量',
      lifestyle: '活动、睡眠与饮水',
    },
    note: '结果只是一般性的估算，不是医疗建议。如果你正在怀孕、未满 18 岁、患有疾病或曾有进食障碍，请咨询医生或注册营养师。',
  },
  'zh-tw': zhTwToolsIndex,
  ko: koToolsIndex,
  th: thToolsIndex,
  id: idToolsIndex,
  ms: msToolsIndex,
  ru: ruToolsIndex,
  km: kmToolsIndex,
  my: myToolsIndex,
  ar: arToolsIndex,
};
