import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { FaqItem } from './calculators/types';
import type { HomeLanguage } from './intl-languages';
import { calculateTdee, type ActivityLevel, type Goal, type Sex } from './tdee';
import { tdee as zhTwTdee } from './locales/zh-tw/tdee';
import { tdee as koTdee } from './locales/ko/tdee';
import { tdee as thTdee } from './locales/th/tdee';
import { tdee as idTdee } from './locales/id/tdee';
import { tdee as msTdee } from './locales/ms/tdee';
import { tdee as ruTdee } from './locales/ru/tdee';
import { tdee as kmTdee } from './locales/km/tdee';
import { tdee as myTdee } from './locales/my/tdee';
import { tdee as arTdee } from './locales/ar/tdee';
import { TDEE_JA_GUIDE } from './tdee-guide-ja';
import { TDEE_ID_GUIDE, TDEE_MS_GUIDE, TDEE_TH_GUIDE } from './tdee-guides-sea';

/** The calculator's URL in each language. */
export const TDEE_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS.tdee;

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the home page. */
export const TDEE_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('tdee');

export interface TdeeCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  form: {
    legend: string;
    units: string;
    metric: string;
    imperial: string;
    sex: string;
    male: string;
    female: string;
    age: string;
    years: string;
    height: string;
    weight: string;
    activity: string;
    activityOptions: Record<ActivityLevel, { label: string; hint: string }>;
    goal: string;
    goalOptions: Record<Goal, string>;
    outOfRange: string;
  };
  result: {
    title: string;
    target: string;
    perDay: string;
    weekly: string;
    perWeek: string;
    tdee: string;
    tdeeRange: (low: string, high: string) => string;
    bmr: string;
    protein: string;
    proteinValue: (low: number, high: number) => string;
    floorNote: string;
    estimateNote: string;
  };
  how: { title: string; paragraphs: string[] };
  limits: { title: string; text: string };
  sourcesTitle: string;
  cta: { title: string; text: string; button: string };
  /**
   * Extra explainer under the calculator. English, Spanish, Vietnamese, Indonesian, Malay, Thai
   * and Japanese are filled in; other languages omit it so the page does not show a guide in the wrong language.
   */
  guide?: TdeeGuide;
}

/** One weight row in the TDEE reference tables. Figures come from `calculateTdee`. */
export interface TdeeReferenceRow {
  weightKg: number;
  bmr: number;
  tdeeLight: number;
  cut: number;
  tdeeModerate: number;
  proteinLow: number;
  proteinHigh: number;
}

/** Weight tables under the TDEE explainer. Vietnamese, Indonesian, Malay, Thai and Japanese fill these in. */
export interface TdeeReferenceTables {
  /** Stable ASCII id for the table heading. Vietnamese defaults to `bang-tdee-tham-khao`. */
  headingId?: string;
  title: string;
  intro: string;
  note: string;
  headers: {
    weight: string;
    bmr: string;
    tdeeLight: string;
    cut: string;
    tdeeModerate: string;
    protein: string;
  };
  tables: Array<{
    caption: string;
    sex: Sex;
    age: number;
    heightCm: number;
    rows: TdeeReferenceRow[];
  }>;
}

/** Extra sections under the TDEE calculator. Numbers match `calculateTdee` for the worked examples. */
export interface TdeeGuide {
  meaningTitle: string;
  /** Two sentences answering "what is TDEE". */
  meaning: string;
  activityTitle: string;
  activityIntro: string;
  activityHeaders: { level: string; band: string; midpoint: string; examples: string };
  activityRows: Array<{ level: string; band: string; midpoint: string; examples: string }>;
  activityNote: string;
  exampleTitle: string;
  example: string[];
  /** Vietnamese, Indonesian, Malay, Thai and Japanese. Other languages leave this out. */
  referenceTables?: TdeeReferenceTables;
  useTitle: string;
  use: string[];
  faqTitle: string;
  /** Optional lead under the FAQ heading. English and Spanish leave this out. */
  faqIntro?: string;
  faq: FaqItem[];
  nextTitle: string;
  next: {
    before: string;
    macro: string;
    between: string;
    protein: string;
    after: string;
    banking: string;
    end: string;
    /** English only. Other languages leave these out, so their Next steps paragraph stays as it is. */
    micronutrientBefore?: string;
    micronutrient?: string;
    micronutrientAfter?: string;
    caloriesBurnedBefore?: string;
    caloriesBurned?: string;
    caloriesBurnedAfter?: string;
    calorieDeficitBefore?: string;
    calorieDeficit?: string;
    calorieDeficitAfter?: string;
    /** English only. Other languages leave these out, so their Next steps paragraph stays as it is. */
    compareBefore?: string;
    compare?: string;
    compareAfter?: string;
    /** Spanish only. Other languages leave these out, so their Next steps paragraph stays as it is. */
    bodyFatBefore?: string;
    bodyFat?: string;
    bodyFatAfter?: string;
    /** Vietnamese only. Other languages leave these out, so their Next steps paragraph stays as it is. */
    mealPlanBefore?: string;
    mealPlan?: string;
    mealPlanAfter?: string;
    /** Vietnamese, Spanish and Japanese. Other languages leave these out. */
    articleBefore?: string;
    article?: string;
    articleAfter?: string;
    /** Indonesian, Malay, Thai and Japanese. Other languages leave these out. */
    bmiBefore?: string;
    bmi?: string;
    bmiAfter?: string;
  };
}

const TDEE_EN_GUIDE: TdeeGuide = {
  meaningTitle: 'What does TDEE mean?',
  meaning:
    'TDEE means total daily energy expenditure: the energy your body uses in a day, at rest and while you move. This page estimates it as BMR from the Mifflin-St Jeor equation, multiplied by the middle of an FAO/WHO/UNU physical activity level (PAL) band.',
  activityTitle: 'Activity multipliers',
  activityIntro:
    'The FAO/WHO/UNU 2004 report groups adult lifestyles into three PAL bands. This calculator uses those bands: it multiplies BMR by the middle of the band you pick, and it also shows the result at both ends.',
  activityHeaders: {
    level: 'Activity on this page',
    band: 'PAL band',
    midpoint: 'Middle used',
    examples: 'Examples on the form',
  },
  activityRows: [
    {
      level: 'Sedentary or lightly active',
      band: '1.40–1.69',
      midpoint: '1.55',
      examples: 'Office work, little exercise',
    },
    {
      level: 'Moderately active',
      band: '1.70–1.99',
      midpoint: '1.85',
      examples: 'Construction work, or running about an hour a day',
    },
    {
      level: 'Vigorously active',
      band: '2.00–2.40',
      midpoint: '2.20',
      examples: 'Farm work without machines, or swimming about two hours a day',
    },
  ],
  activityNote:
    '1.55, 1.85 and 2.20 are the midpoints of the three bands, rounded to two decimal places: (1.40 + 1.69) / 2 is 1.545, (1.70 + 1.99) / 2 is 1.845, and (2.00 + 2.40) / 2 is 2.20. The page does not use a different set of activity factors.',
  exampleTitle: 'A worked example',
  example: [
    'The form opens on a 30-year-old woman, 160 cm and 58 kg, in the light band (office work, little exercise). For women, Mifflin-St Jeor is 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161. That is 10 × 58 + 6.25 × 160 − 5 × 30 − 161 = 1,269 kcal. The page rounds energy to the nearest 10 kcal, so BMR is shown as 1,270.',
    'The middle of the light band is 1.55, and 1,269 × 1.55 = 1,966.95, shown as a TDEE of 1,970 kcal. The ends of that band, 1.40 and 1.69, are shown as about 1,780–2,140 kcal. The goal starts on Lose fat, so the large number is the daily target: Nutree’s own rule subtracts 300 kcal from TDEE, and 1,966.95 − 300 rounds to 1,670 kcal a day. The weekly budget is that target times seven, 11,690 kcal. Protein is shown as 81–116 g, which is 1.4–2.0 g per kg of the 58 kg, the ISSN range this page already uses for people who train. The 300 kcal step is Nutree’s convention, not a figure from Mifflin-St Jeor or FAO/WHO/UNU, and it is not medical advice.',
  ],
  useTitle: 'What to do with your TDEE',
  use: [
    'Read the TDEE as an estimate of maintenance and compare it with the daily calorie target on the same card. Weigh yourself for two to three weeks and follow the trend, not a single morning. If your weight is not moving the way you intended, change what you eat and check again.',
    'The 300 kcal step between TDEE and the fat-loss or muscle-gain target is Nutree’s own convention, not a medical rule. Maintain or recomp keeps the target at TDEE. These figures are for learning the equation, not medical advice. If you are pregnant, have a medical condition, have a history of disordered eating or take medication that affects weight, ask a doctor.',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'What is TDEE?',
      answer:
        'TDEE is total daily energy expenditure, the energy your body uses in a day. This calculator estimates it by multiplying a Mifflin-St Jeor BMR by the middle of an FAO/WHO/UNU activity band.',
    },
    {
      question: 'What is the difference between TDEE and BMR?',
      answer:
        'BMR is the estimate for rest, before activity is counted. TDEE is BMR times a physical activity level, so on this page it is higher than BMR. The lowest middle factor used here is 1.55.',
    },
    {
      question: 'How accurate is this TDEE calculator?',
      answer:
        'It is an estimate, rounded to the nearest 10 kcal. The Mifflin-St Jeor equation and a wide activity band can be off for any one person, and the page does not measure you. If your weight stays steady for a few weeks, the calories you eat in that time are a better guide to your own maintenance.',
    },
    {
      question: 'Do men and women use the same calculation?',
      answer:
        'The equation has the same shape. The constant differs: plus 5 for men and minus 161 for women, from Mifflin-St Jeor (1990). Age, height, weight and the activity band then apply in the same way.',
    },
  ],
  nextTitle: 'Next steps',
  next: {
    before: 'Split that daily target into protein, carbohydrate and fat with the ',
    macro: 'macro calculator',
    between: ', or set a protein range from body weight with the ',
    protein: 'protein calculator',
    after: '. To move calories between days, read ',
    banking: 'calorie banking',
    end: '.',
    micronutrientBefore:
      ' For daily targets for iron, fiber, potassium and other vitamins and minerals, use the ',
    micronutrient: 'micronutrient calculator',
    micronutrientAfter: '.',
    caloriesBurnedBefore: ' To estimate calories for one walk, run or other session, use the ',
    caloriesBurned: 'calories burned calculator',
    caloriesBurnedAfter: '.',
    calorieDeficitBefore: ' To turn a weekly pace into a daily calorie target, use the ',
    calorieDeficit: 'calorie deficit calculator',
    calorieDeficitAfter: '.',
    compareBefore: ' If you are choosing a logging app, see the ',
    compare: 'side-by-side calorie app comparison',
    compareAfter: '.',
  },
};

/**
 * Spanish explainer. The kcal figures are the form defaults (woman, 30, 160 cm, 58 kg, light, cut)
 * as `calculateTdee` returns them, written with a dot for thousands and a comma for decimals,
 * the same way the Spanish prose on this page already writes 1.200 and 6,25.
 */
const TDEE_ES_GUIDE: TdeeGuide = {
  meaningTitle: '¿Qué significa TDEE?',
  meaning:
    'TDEE es el gasto energético total diario: la energía que tu cuerpo usa en un día, en reposo y mientras te mueves. Esta página lo estima como el metabolismo basal de la ecuación de Mifflin-St Jeor, multiplicado por el punto medio de un nivel de actividad física (PAL) del informe FAO/OMS/UNU.',
  activityTitle: 'Factores de actividad',
  activityIntro:
    'El informe FAO/OMS/UNU de 2004 agrupa a los adultos en tres niveles de PAL. La calculadora usa esos niveles: multiplica el metabolismo basal por el punto medio del que eliges y también muestra el resultado en los dos extremos.',
  activityHeaders: {
    level: 'Actividad en esta página',
    band: 'Rango de PAL',
    midpoint: 'Punto medio',
    examples: 'Ejemplos del formulario',
  },
  activityRows: [
    {
      level: 'Sedentario o actividad ligera',
      band: '1,40–1,69',
      midpoint: '1,55',
      examples: 'Trabajo de oficina, poco ejercicio',
    },
    {
      level: 'Actividad moderada',
      band: '1,70–1,99',
      midpoint: '1,85',
      examples: 'Trabajo en la construcción, o correr cerca de una hora al día',
    },
    {
      level: 'Actividad intensa',
      band: '2,00–2,40',
      midpoint: '2,20',
      examples: 'Trabajo agrícola sin máquinas, o nadar unas dos horas al día',
    },
  ],
  activityNote:
    '1,55, 1,85 y 2,20 son los puntos medios de los tres niveles, redondeados a dos decimales: (1,40 + 1,69) / 2 da 1,545, (1,70 + 1,99) / 2 da 1,845 y (2,00 + 2,40) / 2 da 2,20. La página no usa otro conjunto de factores.',
  exampleTitle: 'Un ejemplo con los datos de partida',
  example: [
    'El formulario abre con una mujer de 30 años, 160 cm y 58 kg, en el nivel ligero (trabajo de oficina, poco ejercicio). En mujeres, Mifflin-St Jeor es 10 × peso (kg) + 6,25 × altura (cm) − 5 × edad − 161. Con estos datos: 10 × 58 + 6,25 × 160 − 5 × 30 − 161 = 1.269 kcal. La página redondea la energía a la decena más cercana, así que el metabolismo basal se muestra como 1.270.',
    'El punto medio del nivel ligero es 1,55, y 1.269 × 1,55 = 1.966,95, que se muestra como un TDEE de 1.970 kcal. Los extremos de ese nivel, 1,40 y 1,69, se muestran como unas 1.780–2.140 kcal. El objetivo empieza en perder grasa, así que la cifra grande es la meta del día: la regla de Nutree resta 300 kcal al TDEE, y 1.966,95 − 300 se redondea a 1.670 kcal al día. El presupuesto de la semana es esa meta por siete, 11.690 kcal. Las proteínas aparecen como 81–116 g, esto es 1,4–2,0 g por kg de los 58 kg, el rango que la Sociedad Internacional de Nutrición Deportiva (ISSN) indica para quien entrena y que esta página ya usa. Esos 300 kcal son una convención de Nutree, no una cifra de Mifflin-St Jeor ni de FAO/OMS/UNU, y no son un consejo médico.',
  ],
  useTitle: 'Qué hacer con tu TDEE',
  use: [
    'Lee el TDEE como una estimación de mantenimiento y compáralo con las calorías del objetivo, en la misma tarjeta. Pésate dos o tres semanas y mira la tendencia, no una sola mañana. Si el peso no va hacia donde querías, cambia lo que comes y vuelve a comprobarlo.',
    'Los 300 kcal entre el TDEE y el objetivo de perder grasa o de ganar músculo son una convención de Nutree, no una regla médica. Mantener o recomposición deja el objetivo igual al TDEE. Las cifras sirven para entender la ecuación. Si estás embarazada, tienes una enfermedad, has tenido un trastorno de la conducta alimentaria o tomas medicación que cambia el peso, consulta a un médico.',
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué es el TDEE?',
      answer:
        'El TDEE es el gasto energético total diario, la energía que tu cuerpo usa en un día. Esta calculadora lo estima multiplicando el metabolismo basal de Mifflin-St Jeor por el punto medio de un nivel de actividad de FAO/OMS/UNU.',
    },
    {
      question: '¿Cuál es la diferencia entre TDEE y metabolismo basal (BMR/TMB)?',
      answer:
        'El metabolismo basal, también llamado BMR o TMB, es la estimación en reposo, antes de contar la actividad. El TDEE es ese metabolismo basal multiplicado por un nivel de actividad física, así que en esta página queda por encima del BMR. El punto medio más bajo que se usa aquí es 1,55.',
    },
    {
      question: '¿Cómo calcular mi gasto calórico diario?',
      answer:
        'Multiplica el metabolismo basal por el punto medio de tu nivel de actividad. Con los datos de partida de la página (mujer de 30 años, 160 cm, 58 kg, actividad ligera) el metabolismo basal es 1.269 kcal, se muestra como 1.270, y el TDEE es 1.269 × 1,55, que se muestra como 1.970 kcal. Elige el nivel que se parezca a tu semana, no a un solo día de entreno.',
    },
    {
      question: '¿Qué factor de actividad usar?',
      answer:
        'Usa el nivel de FAO/OMS/UNU que describa tu semana: 1,40–1,69 (punto medio 1,55) si trabajas en una oficina y te mueves poco; 1,70–1,99 (punto medio 1,85) si el trabajo es exigente o corres cerca de una hora al día; 2,00–2,40 (punto medio 2,20) si el trabajo es muy físico o nadas unas dos horas al día. La calculadora aplica el punto medio y muestra los dos extremos.',
    },
    {
      question: '¿Qué tan precisa es?',
      answer:
        'Es una estimación, redondeada a 10 kcal. La ecuación de Mifflin-St Jeor y un nivel de actividad amplio pueden desviarse en una persona concreta, y la página no te mide. Si tu peso se mantiene estable durante unas semanas, las calorías que comes en ese tiempo describen mejor tu propio mantenimiento.',
    },
    {
      question: '¿El cálculo es el mismo para hombres y mujeres?',
      answer:
        'La ecuación tiene la misma forma. Cambia la constante: más 5 en hombres y menos 161 en mujeres, según Mifflin-St Jeor (1990). La edad, la altura, el peso y el nivel de actividad se aplican igual.',
    },
  ],
  nextTitle: 'Siguientes pasos',
  next: {
    before: 'Reparte ese objetivo del día en proteínas, carbohidratos y grasas con la ',
    macro: 'calculadora de macros',
    between: ', o consulta un rango de proteínas a partir del peso con la ',
    protein: 'calculadora de proteínas',
    after: '. Si quieres bajar desde el mantenimiento a un ritmo que elijas, abre la ',
    banking: 'calculadora de déficit calórico',
    end: '.',
    bodyFatBefore: ' Si quieres una estimación del porcentaje de grasa a partir de las medidas, abre la ',
    bodyFat: 'calculadora de grasa corporal',
    bodyFatAfter: '.',
    articleBefore: ' La explicación paso a paso está en ',
    article: 'qué es el TDEE y cómo calcularlo',
    articleAfter: '.',
  },
};

function viReferenceRow(sex: Sex, heightCm: number, weightKg: number): TdeeReferenceRow {
  const light = calculateTdee({
    sex,
    age: 30,
    heightCm,
    weightKg,
    activity: 'light',
    goal: 'cut',
  });
  const moderate = calculateTdee({
    sex,
    age: 30,
    heightCm,
    weightKg,
    activity: 'moderate',
    goal: 'recomp',
  });
  if (!light || !moderate) {
    throw new Error(`TDEE reference row out of range: ${sex} ${weightKg} kg`);
  }
  return {
    weightKg,
    bmr: light.bmr,
    tdeeLight: light.tdee,
    cut: light.target,
    tdeeModerate: moderate.tdee,
    proteinLow: light.proteinLow,
    proteinHigh: light.proteinHigh,
  };
}

/**
 * Vietnamese explainer. Worked-example figures and every reference-table cell come from
 * `calculateTdee` (nearest 10 kcal), written with a dot for thousands and a comma for decimals.
 */
export const TDEE_VI_GUIDE: TdeeGuide = {
  meaningTitle: 'TDEE là gì?',
  meaning:
    'TDEE là tổng năng lượng cơ thể dùng trong một ngày, gồm lúc nghỉ và khi vận động. Trang này ước tính TDEE bằng BMR theo công thức Mifflin-St Jeor, nhân với mức giữa của nhóm PAL theo FAO/WHO/UNU. Kết quả làm tròn đến 10 kcal và chỉ mang tính tham khảo khi bạn lên kế hoạch ăn.',
  activityTitle: 'Bảng hệ số vận động (PAL)',
  activityIntro:
    'Hệ số vận động PAL cho biết TDEE cao hơn BMR bao nhiêu lần. Nutree dùng ba nhóm FAO/WHO/UNU: lấy mức giữa 1,55, 1,85 hoặc 2,20 rồi nhân với BMR, đồng thời hiện khoảng từ hai đầu nhóm. Hãy chọn nhóm gần với cả tuần của bạn, không chỉ một buổi tập.',
  activityHeaders: {
    level: 'Mức trên trang này',
    band: 'Nhóm PAL',
    midpoint: 'Mức giữa dùng để tính',
    examples: 'Ví dụ đời sống',
  },
  activityRows: [
    {
      level: 'Ít vận động hoặc vận động nhẹ',
      band: '1,40–1,69',
      midpoint: '1,55',
      examples: 'Làm văn phòng, đi lại ít, tập nhẹ hoặc không tập trong tuần',
    },
    {
      level: 'Vận động vừa',
      band: '1,70–1,99',
      midpoint: '1,85',
      examples: 'Làm xây dựng, đứng nhiều, hoặc chạy bộ khoảng một giờ mỗi ngày',
    },
    {
      level: 'Vận động nặng',
      band: '2,00–2,40',
      midpoint: '2,20',
      examples: 'Làm nông không dùng máy, lao động chân tay cả ngày, hoặc bơi khoảng hai giờ mỗi ngày',
    },
  ],
  activityNote:
    '1,55, 1,85 và 2,20 là mức giữa của ba nhóm, làm tròn hai chữ số thập phân: (1,40 + 1,69) / 2 = 1,545, (1,70 + 1,99) / 2 = 1,845 và (2,00 + 2,40) / 2 = 2,20. Trang không dùng bộ hệ số vận động khác.',
  exampleTitle: 'Ví dụ tính TDEE giảm cân cho nữ và nam',
  example: [
    'Hai ví dụ dưới đây dùng đúng phép tính của công cụ, làm tròn đến 10 kcal. Nữ 30 tuổi, 160 cm, 58 kg và nam 30 tuổi, 170 cm, 70 kg, cùng vận động nhẹ PAL 1,55 và mục tiêu giảm mỡ, lần lượt có TDEE khoảng 1.970 và 2.510 kcal. Trừ 300 kcal thì mục tiêu còn 1.670 và 2.210 kcal mỗi ngày.',
    'Nữ 30 tuổi, 160 cm, 58 kg, vận động nhẹ (PAL 1,55, mục tiêu giảm mỡ): với nữ, Mifflin-St Jeor là 10 × cân nặng (kg) + 6,25 × chiều cao (cm) − 5 × tuổi − 161, tức 10 × 58 + 6,25 × 160 − 5 × 30 − 161 = 1.269 kcal. Trang làm tròn năng lượng đến 10 kcal nên BMR hiện 1.270 kcal. Mức giữa nhóm nhẹ là 1,55, và 1.269 × 1,55 = 1.966,95, hiện TDEE 1.970 kcal (khoảng 1.780–2.140 kcal). Mục tiêu giảm mỡ (−300 kcal) = 1.670 kcal/ngày; ngân sách tuần = 11.690 kcal/tuần; đạm = 81–116 g/ngày.',
    'Nam 30 tuổi, 170 cm, 70 kg, vận động nhẹ (PAL 1,55, mục tiêu giảm mỡ): với nam, Mifflin-St Jeor cộng 5 thay vì trừ 161, tức 10 × 70 + 6,25 × 170 − 5 × 30 + 5 = 1.617,5 kcal. BMR hiện 1.620 kcal. 1.617,5 × 1,55 = 2.507,125, hiện TDEE 2.510 kcal (khoảng 2.260–2.730 kcal). Mục tiêu giảm mỡ (−300 kcal) = 2.210 kcal/ngày; ngân sách tuần = 15.470 kcal/tuần; đạm = 98–140 g/ngày. Bước 300 kcal là quy ước của Nutree, không phải số từ Mifflin-St Jeor hay FAO/WHO/UNU, và không phải tư vấn y khoa.',
  ],
  referenceTables: {
    title: 'Bảng TDEE tham khảo',
    intro:
      'Bảng dưới đây giữ tuổi 30 và vận động nhẹ PAL 1,55, rồi đổi cân nặng. Nữ cao 160 cm từ 45 đến 65 kg; nam cao 170 cm từ 55 đến 90 kg. Mỗi ô lấy từ cùng phép tính của công cụ: BMR, TDEE nhẹ, mục tiêu giảm mỡ trừ 300 kcal, TDEE vừa PAL 1,85 và khoảng đạm gợi ý.',
    note: 'Các ô là ước tính, làm tròn đến 10 kcal. Đạm là 1,4–2,0 g cho mỗi kg cân nặng. Hãy nhập số đo của bạn vào công cụ phía trên để có kết quả riêng.',
    headers: {
      weight: 'Cân nặng',
      bmr: 'BMR',
      tdeeLight: 'TDEE nhẹ (PAL 1,55)',
      cut: 'Giảm mỡ (−300 kcal)',
      tdeeModerate: 'TDEE vừa (PAL 1,85)',
      protein: 'Đạm gợi ý (g/ngày)',
    },
    tables: [
      {
        caption: 'Nữ (30 tuổi, 160 cm)',
        sex: 'female',
        age: 30,
        heightCm: 160,
        rows: [45, 50, 55, 60, 65].map((weightKg) => viReferenceRow('female', 160, weightKg)),
      },
      {
        caption: 'Nam (30 tuổi, 170 cm)',
        sex: 'male',
        age: 30,
        heightCm: 170,
        rows: [55, 60, 70, 80, 90].map((weightKg) => viReferenceRow('male', 170, weightKg)),
      },
    ],
  },
  useTitle: 'Cách dùng TDEE để giảm cân, giữ cân và tăng cơ',
  use: [
    'Muốn giảm mỡ thì lấy TDEE trừ 300 kcal, nhưng không xuống dưới BMR hoặc 1.200 kcal với nữ và 1.500 kcal với nam. Giữ cân hoặc recomp thì ăn bằng TDEE. Tăng cơ thì cộng 300 kcal. Hãy theo dõi cân nặng 2–3 tuần rồi chỉnh theo xu hướng, không theo một buổi sáng.',
    'Bước 300 kcal giữa TDEE và mục tiêu giảm mỡ hoặc tăng cơ là quy ước của Nutree, không phải quy tắc y khoa. Giữ cân hoặc recomp giữ mục tiêu bằng TDEE. Các con số dùng để hiểu phép tính. Nếu bạn đang mang thai, có bệnh lý, có tiền sử rối loạn ăn uống hoặc đang dùng thuốc ảnh hưởng đến cân nặng, hãy hỏi bác sĩ.',
  ],
  faqTitle: 'Câu hỏi thường gặp về tính TDEE',
  faqIntro:
    'Các câu trả lời dưới đây giải thích TDEE khác BMR thế nào, vì sao giảm mỡ trừ 300 kcal, vì sao không ăn dưới sàn calo, vì sao trang dùng ba nhóm PAL và vì sao cân nặng dao động theo ngày. Mọi con số khớp với công cụ trên trang này và chỉ mang tính giáo dục.',
  faq: [
    {
      question: 'TDEE và BMR khác nhau thế nào?',
      answer:
        'BMR là năng lượng ước tính lúc nghỉ, trước khi tính vận động. TDEE bằng BMR nhân hệ số PAL, nên trên trang này TDEE luôn cao hơn BMR. Mức giữa thấp nhất đang dùng là 1,55.',
    },
    {
      question: 'Muốn giảm cân nên ăn ít hơn TDEE bao nhiêu calo mỗi ngày?',
      answer:
        'Nutree dùng bước 300 kcal: mục tiêu giảm mỡ bằng TDEE trừ 300 kcal. Đây là quy ước của Nutree, không phải con số từ Mifflin-St Jeor hay FAO/WHO/UNU. Nếu mức đó xuống dưới BMR hoặc dưới 1.200 kcal với nữ và 1.500 kcal với nam, công cụ giữ mục tiêu ở sàn đó.',
    },
    {
      question: 'Có nên ăn dưới mức BMR để giảm cân nhanh hơn không?',
      answer:
        'Không. Công cụ không đặt mục tiêu dưới BMR, cũng không dưới 1.200 kcal với nữ và 1.500 kcal với nam. Ăn thấp hơn mức nghỉ thì kết quả trên trang không còn khớp quy tắc đang dùng. Nếu bạn muốn giảm nhanh hơn, hãy hỏi bác sĩ thay vì tự hạ calo dưới sàn.',
    },
    {
      question: 'Vì sao Nutree dùng 3 nhóm PAL (1,55 / 1,85 / 2,20) thay vì 5 mức 1,2–1,9?',
      answer:
        'Báo cáo FAO/WHO/UNU năm 2004 chia người trưởng thành thành ba nhóm PAL: 1,40–1,69, 1,70–1,99 và 2,00–2,40. Công cụ lấy mức giữa 1,55, 1,85 và 2,20, làm tròn hai chữ số thập phân. Năm mức 1,2–1,9 là thang khác; trang này không dùng thang đó.',
    },
    {
      question: 'Nam và nữ tính TDEE khác nhau ở điểm nào?',
      answer:
        'Công thức cùng dạng. Hằng số khác: cộng 5 với nam và trừ 161 với nữ, theo Mifflin-St Jeor (1990). Tuổi, chiều cao, cân nặng và nhóm vận động áp dụng giống nhau. Sàn calo khi giảm mỡ cũng khác: 1.200 kcal với nữ và 1.500 kcal với nam.',
    },
    {
      question: 'Bao lâu nên tính lại TDEE một lần?',
      answer:
        'Tính lại khi cân nặng, mức vận động hoặc mục tiêu đổi rõ, hoặc sau khoảng 2–3 tuần theo dõi cân. Một lần cân buổi sáng chưa đủ để kết luận. Nếu xu hướng không đi đúng hướng bạn muốn, chỉnh lượng ăn rồi tính lại với số đo mới.',
    },
    {
      question: 'Vì sao ăn đúng mức TDEE mà cân nặng vẫn dao động theo ngày?',
      answer:
        'Cân nặng đổi theo nước, muối, glycogen và tiêu hoá, không chỉ theo calo trong một ngày. TDEE trên trang là ước tính làm tròn 10 kcal, có thể lệch với từng người. Hãy nhìn xu hướng 2–3 tuần, không nhìn một buổi sáng.',
    },
  ],
  nextTitle: 'Bước tiếp theo',
  next: {
    before: 'Chia mục tiêu calo thành đạm, tinh bột và chất béo với ',
    macro: 'công cụ tính macro',
    between: ', hoặc lấy khoảng đạm theo cân nặng với ',
    protein: 'công cụ tính protein',
    after: '. Muốn xem mức thiếu calo theo tốc độ giảm, mở ',
    banking: 'công cụ tính thâm hụt calo',
    end: '.',
    mealPlanBefore: ' Xem một ngày ăn mẫu ở ',
    mealPlan: 'thực đơn giảm cân',
    mealPlanAfter: '.',
    articleBefore: ' Giải thích từng bước nằm ở bài ',
    article: 'TDEE là gì',
    articleAfter: '.',
  },
};

export { TDEE_ID_GUIDE, TDEE_MS_GUIDE, TDEE_TH_GUIDE };
export { TDEE_JA_GUIDE };

export const TDEE_COPY: Record<HomeLanguage, TdeeCopy> = {
  vi: {
    metaTitle: 'Tính TDEE: công cụ tính calo cần nạp mỗi ngày | Nutree',
    metaDescription:
      'Tính TDEE giảm cân cho nam và nữ theo công thức Mifflin-St Jeor: xem BMR, lượng calo mỗi ngày để giảm mỡ hoặc giữ cân, ngân sách tuần và mức đạm.',
    h1: 'Tính TDEE và lượng calo mỗi ngày',
    intro:
      'Nhập vài thông số để ước tính TDEE (tổng năng lượng cơ thể tiêu hao mỗi ngày), mức calo cho mục tiêu của bạn và ngân sách calo cho cả tuần.',
    form: {
      legend: 'Thông số của bạn',
      units: 'Đơn vị',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Giới tính',
      male: 'Nam',
      female: 'Nữ',
      age: 'Tuổi',
      years: 'tuổi',
      height: 'Chiều cao',
      weight: 'Cân nặng',
      activity: 'Mức vận động',
      activityOptions: {
        light: { label: 'Ít vận động hoặc vận động nhẹ', hint: 'Làm văn phòng, ít tập luyện' },
        moderate: { label: 'Vận động vừa', hint: 'Làm xây dựng, hoặc chạy bộ khoảng một giờ mỗi ngày' },
        vigorous: { label: 'Vận động nặng', hint: 'Làm nông không dùng máy, hoặc bơi khoảng hai giờ mỗi ngày' },
      },
      goal: 'Mục tiêu',
      goalOptions: { cut: 'Giảm mỡ', recomp: 'Giữ cân, recomp', bulk: 'Tăng cơ' },
      outOfRange: 'Công cụ dành cho người từ 18 đến 80 tuổi, cao 130–220 cm, nặng 35–250 kg.',
    },
    result: {
      title: 'Kết quả ước tính',
      target: 'Calo mỗi ngày cho mục tiêu',
      perDay: 'kcal/ngày',
      weekly: 'Ngân sách calo cả tuần',
      perWeek: 'kcal/tuần',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `Khoảng ${low}–${high} kcal trong nhóm vận động này`,
      bmr: 'BMR (năng lượng lúc nghỉ)',
      protein: 'Đạm mỗi ngày',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'Mức giảm 300 kcal sẽ xuống dưới BMR hoặc mức tối thiểu, nên mục tiêu được giữ ở mức đó.',
      estimateNote: 'Đây là ước tính, làm tròn đến 10 kcal. Hãy theo dõi cân nặng vài tuần rồi điều chỉnh.',
    },
    how: {
      title: 'Cách tính',
      paragraphs: [
        'BMR được ước tính bằng công thức Mifflin-St Jeor: 10 × cân nặng (kg) + 6,25 × chiều cao (cm) − 5 × tuổi, cộng 5 với nam hoặc trừ 161 với nữ.',
        'TDEE bằng BMR nhân với hệ số vận động (PAL). Báo cáo của FAO/WHO/UNU chia người trưởng thành thành ba nhóm: 1,40–1,69, 1,70–1,99 và 2,00–2,40. Công cụ lấy mức giữa của nhóm bạn chọn và cho thấy cả hai đầu của nhóm.',
        'Mục tiêu calo theo quy tắc của Nutree: giảm 300 kcal để giảm mỡ, tăng 300 kcal để tăng cơ, giữ nguyên khi recomp. Mục tiêu không xuống dưới BMR hoặc dưới 1.200 kcal với nữ và 1.500 kcal với nam.',
        'Lượng đạm là mốc 1,4–2,0 g cho mỗi kg cân nặng mỗi ngày mà Hiệp hội Dinh dưỡng Thể thao Quốc tế (ISSN) gợi ý cho người có tập luyện.',
        'Ngân sách tuần là mục tiêu mỗi ngày nhân 7. Cân nặng thay đổi theo mức năng lượng trung bình trong nhiều ngày, nên một ngày ăn nhiều hơn có thể bù bằng những ngày còn lại. Nutree làm việc chia lại này cho bạn.',
      ],
    },
    limits: {
      title: 'Giới hạn của công cụ',
      text: 'Kết quả mang tính giáo dục, không phải tư vấn y khoa. Công thức có thể lệch với từng người. Nếu bạn đang mang thai, có bệnh lý, có tiền sử rối loạn ăn uống hoặc đang dùng thuốc ảnh hưởng đến cân nặng, hãy hỏi bác sĩ.',
    },
    sourcesTitle: 'Nguồn',
    cta: {
      title: 'Để Nutree theo dõi con số này giúp bạn',
      text: 'Nutree đặt mục tiêu theo cơ thể bạn, ghi bữa ăn từ một tấm ảnh và tự cân bằng lại ngân sách tuần khi có ngày ăn lệch.',
      button: 'Tạo kế hoạch cho tôi',
    },
    guide: TDEE_VI_GUIDE,
  },
  en: {
    metaTitle: 'TDEE calculator: daily calories and a weekly budget | Nutree',
    metaDescription:
      'TDEE calculator for men and women. Mifflin-St Jeor BMR times your activity level, shown as daily calories and a weekly budget. No sign-up.',
    h1: 'TDEE calculator',
    intro:
      'Enter a few details to estimate your TDEE (the energy your body uses in a day), a calorie target for your goal and a calorie budget for the week.',
    form: {
      legend: 'Your details',
      units: 'Units',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Sex',
      male: 'Male',
      female: 'Female',
      age: 'Age',
      years: 'years',
      height: 'Height',
      weight: 'Weight',
      activity: 'Activity',
      activityOptions: {
        light: { label: 'Sedentary or lightly active', hint: 'Office work, little exercise' },
        moderate: { label: 'Moderately active', hint: 'Construction work, or running about an hour a day' },
        vigorous: { label: 'Vigorously active', hint: 'Farm work without machines, or swimming about two hours a day' },
      },
      goal: 'Goal',
      goalOptions: { cut: 'Lose fat', recomp: 'Maintain or recomp', bulk: 'Build muscle' },
      outOfRange: 'This calculator covers ages 18 to 80, heights of 130–220 cm and weights of 35–250 kg.',
    },
    result: {
      title: 'Your estimate',
      target: 'Daily calories for your goal',
      perDay: 'kcal/day',
      weekly: 'Calorie budget for the week',
      perWeek: 'kcal/week',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `About ${low}–${high} kcal across this activity band`,
      bmr: 'BMR (energy at rest)',
      protein: 'Protein per day',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'A 300 kcal cut would go below your BMR or the minimum, so the target is held there.',
      estimateNote: 'These are estimates, rounded to 10 kcal. Track your weight for a few weeks and adjust.',
    },
    how: {
      title: 'How it is calculated',
      paragraphs: [
        'BMR is estimated with the Mifflin-St Jeor equation: 10 × weight (kg) + 6.25 × height (cm) − 5 × age, plus 5 for men or minus 161 for women.',
        'TDEE is BMR times a physical activity level (PAL). The FAO/WHO/UNU report groups adults into three bands: 1.40–1.69, 1.70–1.99 and 2.00–2.40. The calculator uses the middle of the band you pick and shows both ends.',
        'The calorie target follows Nutree’s own rule: 300 kcal less to lose fat, 300 kcal more to build muscle, no change for recomp. It never goes below your BMR, or below 1,200 kcal for women and 1,500 kcal for men.',
        'The protein range is the 1.4–2.0 g per kg of body weight a day that the International Society of Sports Nutrition suggests for people who train.',
        'The weekly budget is the daily target times seven. Body weight follows average energy balance over many days, so a bigger day can be made up across the days that are left. Nutree does that rebalancing for you.',
      ],
    },
    limits: {
      title: 'What this calculator cannot tell you',
      text: 'The result is educational, not medical advice. The equation can be off for any one person. If you are pregnant, have a medical condition, have a history of disordered eating or take medication that affects weight, ask a doctor.',
    },
    sourcesTitle: 'Sources',
    cta: {
      title: 'Let Nutree keep track of this for you',
      text: 'Nutree sets targets for your body, logs a meal from a photo and rebalances your weekly budget when a day goes off plan.',
      button: 'Build my plan',
    },
    guide: TDEE_EN_GUIDE,
  },
  es: {
    metaTitle: 'Calculadora TDEE: calorías diarias y semanales | Nutree',
    metaDescription:
      'Gasto calórico diario total con la fórmula Mifflin-St Jeor: calorías de mantenimiento, déficit y volumen según tu edad, altura, peso y actividad física.',
    h1: 'Calculadora de TDEE',
    intro:
      'Introduce unos datos para estimar tu TDEE (la energía que tu cuerpo gasta al día), un objetivo de calorías para tu meta y un presupuesto de calorías para la semana.',
    form: {
      legend: 'Tus datos',
      units: 'Unidades',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Sexo',
      male: 'Hombre',
      female: 'Mujer',
      age: 'Edad',
      years: 'años',
      height: 'Altura',
      weight: 'Peso',
      activity: 'Actividad',
      activityOptions: {
        light: { label: 'Sedentario o actividad ligera', hint: 'Trabajo de oficina, poco ejercicio' },
        moderate: { label: 'Actividad moderada', hint: 'Trabajo en la construcción, o correr cerca de una hora al día' },
        vigorous: { label: 'Actividad intensa', hint: 'Trabajo agrícola sin máquinas, o nadar unas dos horas al día' },
      },
      goal: 'Objetivo',
      goalOptions: { cut: 'Perder grasa', recomp: 'Mantener o recomposición', bulk: 'Ganar músculo' },
      outOfRange: 'La calculadora cubre de 18 a 80 años, de 130 a 220 cm y de 35 a 250 kg.',
    },
    result: {
      title: 'Tu estimación',
      target: 'Calorías diarias para tu objetivo',
      perDay: 'kcal/día',
      weekly: 'Presupuesto de calorías de la semana',
      perWeek: 'kcal/semana',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `Entre ${low} y ${high} kcal en este nivel de actividad`,
      bmr: 'Metabolismo basal (BMR)',
      protein: 'Proteína al día',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'Un recorte de 300 kcal quedaría por debajo de tu metabolismo basal o del mínimo, así que el objetivo se mantiene ahí.',
      estimateNote: 'Son estimaciones, redondeadas a 10 kcal. Sigue tu peso unas semanas y ajusta.',
    },
    how: {
      title: 'Cómo se calcula',
      paragraphs: [
        'El metabolismo basal se estima con la ecuación de Mifflin-St Jeor: 10 × peso (kg) + 6,25 × altura (cm) − 5 × edad, más 5 en hombres o menos 161 en mujeres.',
        'El TDEE es el metabolismo basal multiplicado por un nivel de actividad física (PAL). El informe de FAO/OMS/UNU agrupa a los adultos en tres niveles: 1,40–1,69, 1,70–1,99 y 2,00–2,40. La calculadora usa el punto medio del nivel elegido y muestra sus dos extremos.',
        'El objetivo de calorías sigue la regla de Nutree: 300 kcal menos para perder grasa, 300 kcal más para ganar músculo y sin cambios en recomposición. Nunca baja del metabolismo basal ni de 1.200 kcal en mujeres y 1.500 kcal en hombres.',
        'El rango de proteína es el de 1,4–2,0 g por kg de peso al día que la Sociedad Internacional de Nutrición Deportiva sugiere para personas que entrenan.',
        'El presupuesto semanal es el objetivo diario multiplicado por siete. El peso sigue el balance medio de energía de muchos días, así que un día de más se puede compensar en los días que quedan. Nutree hace ese reequilibrio por ti.',
      ],
    },
    limits: {
      title: 'Lo que esta calculadora no puede decirte',
      text: 'El resultado es educativo, no consejo médico. La ecuación puede desviarse en cada persona. Si estás embarazada, tienes una condición médica, antecedentes de trastornos alimentarios o tomas medicación que afecta al peso, consulta a un médico.',
    },
    sourcesTitle: 'Fuentes',
    cta: {
      title: 'Deja que Nutree lleve la cuenta por ti',
      text: 'Nutree fija objetivos para tu cuerpo, registra una comida con una foto y reequilibra tu presupuesto semanal cuando un día se sale del plan.',
      button: 'Crear mi plan',
    },
    guide: TDEE_ES_GUIDE,
  },
  fr: {
    metaTitle: 'Calculateur TDEE : calories par jour et par semaine | Nutree',
    metaDescription:
      'Calculez votre TDEE et votre métabolisme de base avec l’équation de Mifflin-St Jeor : calories par jour, budget de la semaine et protéines.',
    h1: 'Calculateur de TDEE',
    intro:
      'Saisissez quelques données pour estimer votre TDEE (l’énergie que votre corps dépense en une journée), un objectif calorique selon votre but et un budget calorique pour la semaine.',
    form: {
      legend: 'Vos données',
      units: 'Unités',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Sexe',
      male: 'Homme',
      female: 'Femme',
      age: 'Âge',
      years: 'ans',
      height: 'Taille',
      weight: 'Poids',
      activity: 'Activité',
      activityOptions: {
        light: { label: 'Sédentaire ou peu actif', hint: 'Travail de bureau, peu d’exercice' },
        moderate: { label: 'Modérément actif', hint: 'Travail dans le bâtiment, ou environ une heure de course par jour' },
        vigorous: { label: 'Très actif', hint: 'Travail agricole sans machines, ou environ deux heures de natation par jour' },
      },
      goal: 'Objectif',
      goalOptions: { cut: 'Perdre du gras', recomp: 'Maintien ou recomposition', bulk: 'Prendre du muscle' },
      outOfRange: 'Le calculateur couvre de 18 à 80 ans, de 130 à 220 cm et de 35 à 250 kg.',
    },
    result: {
      title: 'Votre estimation',
      target: 'Calories par jour pour votre objectif',
      perDay: 'kcal/jour',
      weekly: 'Budget calorique de la semaine',
      perWeek: 'kcal/semaine',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `Entre ${low} et ${high} kcal pour ce niveau d’activité`,
      bmr: 'Métabolisme de base (BMR)',
      protein: 'Protéines par jour',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'Une baisse de 300 kcal passerait sous votre métabolisme de base ou sous le minimum : l’objectif est maintenu à ce niveau.',
      estimateNote: 'Ce sont des estimations, arrondies à 10 kcal. Suivez votre poids quelques semaines, puis ajustez.',
    },
    how: {
      title: 'Comment c’est calculé',
      paragraphs: [
        'Le métabolisme de base est estimé avec l’équation de Mifflin-St Jeor : 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge, plus 5 pour les hommes ou moins 161 pour les femmes.',
        'Le TDEE est le métabolisme de base multiplié par un niveau d’activité physique (NAP). Le rapport FAO/OMS/UNU classe les adultes en trois niveaux : 1,40–1,69, 1,70–1,99 et 2,00–2,40. Le calculateur prend le milieu du niveau choisi et en montre les deux bornes.',
        'L’objectif calorique suit la règle de Nutree : 300 kcal de moins pour perdre du gras, 300 kcal de plus pour prendre du muscle, aucun changement en recomposition. Il ne descend jamais sous le métabolisme de base, ni sous 1 200 kcal pour les femmes et 1 500 kcal pour les hommes.',
        'La fourchette de protéines est celle de 1,4–2,0 g par kg de poids par jour que la Société internationale de nutrition sportive propose aux personnes qui s’entraînent.',
        'Le budget hebdomadaire est l’objectif quotidien multiplié par sept. Le poids suit le bilan énergétique moyen sur plusieurs jours : un écart un jour peut se rattraper sur les jours restants. Nutree fait ce rééquilibrage pour vous.',
      ],
    },
    limits: {
      title: 'Ce que ce calculateur ne peut pas vous dire',
      text: 'Le résultat est informatif, pas un avis médical. L’équation peut s’écarter de la réalité pour une personne donnée. En cas de grossesse, de problème de santé, d’antécédents de troubles alimentaires ou de traitement influant sur le poids, demandez l’avis d’un médecin.',
    },
    sourcesTitle: 'Sources',
    cta: {
      title: 'Laissez Nutree suivre ces chiffres pour vous',
      text: 'Nutree fixe des objectifs adaptés à votre corps, note un repas à partir d’une photo et rééquilibre votre budget de la semaine quand une journée s’écarte du plan.',
      button: 'Créer mon plan',
    },
  },
  de: {
    metaTitle: 'TDEE-Rechner: Kalorien pro Tag und Wochenbudget | Nutree',
    metaDescription:
      'Berechne TDEE und Grundumsatz mit der Mifflin-St-Jeor-Formel: Alter, Größe, Gewicht und Aktivität eingeben, Tageskalorien und Proteinbedarf erhalten.',
    h1: 'TDEE-Rechner',
    intro:
      'Gib ein paar Angaben ein, um deinen TDEE (die Energie, die dein Körper am Tag verbraucht), ein Kalorienziel für dein Vorhaben und ein Kalorienbudget für die Woche zu schätzen.',
    form: {
      legend: 'Deine Angaben',
      units: 'Einheiten',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Geschlecht',
      male: 'Männlich',
      female: 'Weiblich',
      age: 'Alter',
      years: 'Jahre',
      height: 'Größe',
      weight: 'Gewicht',
      activity: 'Aktivität',
      activityOptions: {
        light: { label: 'Sitzend oder leicht aktiv', hint: 'Büroarbeit, wenig Sport' },
        moderate: { label: 'Mäßig aktiv', hint: 'Arbeit auf dem Bau oder etwa eine Stunde Laufen am Tag' },
        vigorous: { label: 'Sehr aktiv', hint: 'Landarbeit ohne Maschinen oder etwa zwei Stunden Schwimmen am Tag' },
      },
      goal: 'Ziel',
      goalOptions: { cut: 'Fett verlieren', recomp: 'Halten oder Rekomposition', bulk: 'Muskeln aufbauen' },
      outOfRange: 'Der Rechner gilt für 18 bis 80 Jahre, 130–220 cm und 35–250 kg.',
    },
    result: {
      title: 'Deine Schätzung',
      target: 'Kalorien pro Tag für dein Ziel',
      perDay: 'kcal/Tag',
      weekly: 'Kalorienbudget der Woche',
      perWeek: 'kcal/Woche',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `Etwa ${low}–${high} kcal in dieser Aktivitätsstufe`,
      bmr: 'Grundumsatz (BMR)',
      protein: 'Protein pro Tag',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'Ein Minus von 300 kcal läge unter deinem Grundumsatz oder dem Minimum, deshalb bleibt das Ziel dort.',
      estimateNote: 'Das sind Schätzungen, auf 10 kcal gerundet. Beobachte dein Gewicht ein paar Wochen und passe an.',
    },
    how: {
      title: 'So wird gerechnet',
      paragraphs: [
        'Der Grundumsatz wird mit der Mifflin-St-Jeor-Formel geschätzt: 10 × Gewicht (kg) + 6,25 × Größe (cm) − 5 × Alter, plus 5 bei Männern oder minus 161 bei Frauen.',
        'Der TDEE ist der Grundumsatz mal einem Aktivitätsfaktor (PAL). Der Bericht von FAO/WHO/UNU teilt Erwachsene in drei Stufen ein: 1,40–1,69, 1,70–1,99 und 2,00–2,40. Der Rechner nimmt die Mitte der gewählten Stufe und zeigt beide Enden.',
        'Das Kalorienziel folgt der Regel von Nutree: 300 kcal weniger zum Fettabbau, 300 kcal mehr zum Muskelaufbau, keine Änderung bei Rekomposition. Es fällt nie unter den Grundumsatz und nie unter 1.200 kcal bei Frauen bzw. 1.500 kcal bei Männern.',
        'Der Proteinbereich entspricht den 1,4–2,0 g pro kg Körpergewicht am Tag, die die International Society of Sports Nutrition für Trainierende nennt.',
        'Das Wochenbudget ist das Tagesziel mal sieben. Das Körpergewicht folgt der durchschnittlichen Energiebilanz über viele Tage, ein größerer Tag lässt sich also über die übrigen Tage ausgleichen. Nutree übernimmt dieses Ausgleichen für dich.',
      ],
    },
    limits: {
      title: 'Was dieser Rechner nicht sagen kann',
      text: 'Das Ergebnis dient der Information und ist keine medizinische Beratung. Die Formel kann im Einzelfall danebenliegen. Bei Schwangerschaft, Erkrankungen, einer Essstörung in der Vorgeschichte oder Medikamenten, die das Gewicht beeinflussen, frag eine Ärztin oder einen Arzt.',
    },
    sourcesTitle: 'Quellen',
    cta: {
      title: 'Lass Nutree diese Zahlen für dich im Blick behalten',
      text: 'Nutree setzt Ziele für deinen Körper, trägt eine Mahlzeit per Foto ein und gleicht dein Wochenbudget aus, wenn ein Tag vom Plan abweicht.',
      button: 'Meinen Plan erstellen',
    },
  },
  ja: {
    metaTitle: 'TDEE計算ツール：1日の消費カロリーと週間予算 | Nutree',
    metaDescription:
      'Mifflin-St Jeor式でTDEEと基礎代謝を計算。年齢・身長・体重・活動量を入力すると、1日の目標カロリー、1週間のカロリー予算、たんぱく質量の目安がわかります。',
    h1: 'TDEE計算ツール',
    intro: 'いくつかの項目を入力すると、TDEE（1日に体が消費するエネルギー）、目的に合わせた目標カロリー、1週間のカロリー予算を推定します。',
    form: {
      legend: 'あなたの情報',
      units: '単位',
      metric: 'kg・cm',
      imperial: 'lb・in',
      sex: '性別',
      male: '男性',
      female: '女性',
      age: '年齢',
      years: '歳',
      height: '身長',
      weight: '体重',
      activity: '活動量',
      activityOptions: {
        light: { label: '低い（座りがち、軽い活動）', hint: 'デスクワーク中心、運動は少なめ' },
        moderate: { label: 'ふつう', hint: '建設作業、または1日1時間ほどのランニング' },
        vigorous: { label: '高い', hint: '機械を使わない農作業、または1日2時間ほどの水泳' },
      },
      goal: '目的',
      goalOptions: { cut: '減量', recomp: '維持・リコンプ', bulk: '増量' },
      outOfRange: 'このツールは18〜80歳、身長130〜220cm、体重35〜250kgを対象としています。',
    },
    result: {
      title: '推定結果',
      target: '目的に合わせた1日のカロリー',
      perDay: 'kcal/日',
      weekly: '1週間のカロリー予算',
      perWeek: 'kcal/週',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `この活動レベルでは約${low}〜${high}kcal`,
      bmr: '基礎代謝（BMR）',
      protein: '1日のたんぱく質',
      proteinValue: (low, high) => `${low}〜${high}g`,
      floorNote: '300kcal減らすと基礎代謝または最低ラインを下回るため、目標はその水準で止めています。',
      estimateNote: 'いずれも推定値で、10kcal単位に丸めています。数週間体重を記録して調整してください。',
    },
    how: {
      title: '計算方法',
      paragraphs: [
        '基礎代謝はMifflin-St Jeor式で推定します：10 × 体重(kg) + 6.25 × 身長(cm) − 5 × 年齢、男性は+5、女性は−161。',
        'TDEEは基礎代謝に身体活動レベル（PAL）を掛けたものです。FAO/WHO/UNUの報告書は成人を1.40〜1.69、1.70〜1.99、2.00〜2.40の3段階に分けています。このツールは選んだ段階の中央値を使い、両端の値も表示します。',
        '目標カロリーはNutreeのルールに従います：減量は−300kcal、増量は+300kcal、リコンプは変更なし。基礎代謝、または女性1,200kcal・男性1,500kcalを下回ることはありません。',
        'たんぱく質の目安は、国際スポーツ栄養学会（ISSN）がトレーニングをする人に示している体重1kgあたり1日1.4〜2.0gです。',
        '週間予算は1日の目標×7です。体重は数日間の平均的なエネルギー収支に従うため、食べすぎた日は残りの日で調整できます。Nutreeはこの再配分を自動で行います。',
      ],
    },
    limits: {
      title: 'このツールでわからないこと',
      text: '結果は参考情報であり、医療上の助言ではありません。計算式は人によって誤差があります。妊娠中の方、持病のある方、摂食障害の経験がある方、体重に影響する薬を服用中の方は医師にご相談ください。',
    },
    sourcesTitle: '出典',
    cta: {
      title: 'この数字の管理はNutreeにおまかせ',
      text: 'Nutreeはあなたの体に合わせて目標を設定し、写真から食事を記録し、予定どおりにいかない日があれば週間予算を自動で調整します。',
      button: 'プランを作成する',
    },
    guide: TDEE_JA_GUIDE,
  },
  zh: {
    metaTitle: 'TDEE 计算器：每日热量与每周预算 | Nutree',
    metaDescription: '用 Mifflin-St Jeor 公式计算 TDEE 和基础代谢。输入年龄、身高、体重和活动量，即可得到每日目标热量、每周热量预算和蛋白质范围。',
    h1: 'TDEE 计算器',
    intro: '输入几项数据，估算你的 TDEE（身体每天消耗的能量）、符合目标的每日热量，以及一周的热量预算。',
    form: {
      legend: '你的数据',
      units: '单位',
      metric: '公斤、厘米',
      imperial: '磅、英寸',
      sex: '性别',
      male: '男',
      female: '女',
      age: '年龄',
      years: '岁',
      height: '身高',
      weight: '体重',
      activity: '活动量',
      activityOptions: {
        light: { label: '久坐或轻度活动', hint: '办公室工作，很少运动' },
        moderate: { label: '中度活动', hint: '建筑工作，或每天跑步约一小时' },
        vigorous: { label: '重度活动', hint: '非机械化农活，或每天游泳约两小时' },
      },
      goal: '目标',
      goalOptions: { cut: '减脂', recomp: '维持或身体重组', bulk: '增肌' },
      outOfRange: '本计算器适用于 18–80 岁、身高 130–220 厘米、体重 35–250 公斤。',
    },
    result: {
      title: '估算结果',
      target: '符合目标的每日热量',
      perDay: '千卡/天',
      weekly: '一周热量预算',
      perWeek: '千卡/周',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `该活动等级约为 ${low}–${high} 千卡`,
      bmr: '基础代谢（BMR）',
      protein: '每日蛋白质',
      proteinValue: (low, high) => `${low}–${high} 克`,
      floorNote: '减少 300 千卡会低于基础代谢或最低值，因此目标保持在该水平。',
      estimateNote: '以上均为估算值，四舍五入到 10 千卡。请记录几周体重后再调整。',
    },
    how: {
      title: '计算方法',
      paragraphs: [
        '基础代谢用 Mifflin-St Jeor 公式估算：10 × 体重（公斤）+ 6.25 × 身高（厘米）− 5 × 年龄，男性加 5，女性减 161。',
        'TDEE 等于基础代谢乘以身体活动水平（PAL）。FAO/WHO/UNU 的报告把成年人分为三档：1.40–1.69、1.70–1.99 和 2.00–2.40。计算器取所选档位的中间值，并显示两端的结果。',
        '热量目标遵循 Nutree 的规则：减脂减少 300 千卡，增肌增加 300 千卡，身体重组不变。目标不会低于基础代谢，也不会低于女性 1,200 千卡、男性 1,500 千卡。',
        '蛋白质范围采用国际运动营养学会（ISSN）为训练人群建议的每天每公斤体重 1.4–2.0 克。',
        '每周预算等于每日目标乘以七。体重取决于多天的平均能量平衡，因此某天吃多了，可以在剩下的几天里补回来。Nutree 会替你完成这种重新分配。',
      ],
    },
    limits: {
      title: '这个计算器不能告诉你的事',
      text: '结果仅供参考，不构成医疗建议。公式对个人可能存在偏差。如果你正在怀孕、患有疾病、有进食障碍史，或正在服用影响体重的药物，请咨询医生。',
    },
    sourcesTitle: '来源',
    cta: {
      title: '让 Nutree 替你追踪这些数字',
      text: 'Nutree 根据你的身体设定目标，通过照片记录饮食，并在某天偏离计划时重新平衡你的每周预算。',
      button: '生成我的计划',
    },
  },
  'zh-tw': zhTwTdee,
  ko: koTdee,
  th: {
    ...thTdee,
    metaDescription:
      'หาค่า TDEE และคำนวณ TDEE ลดน้ำหนักด้วยสมการ Mifflin-St Jeor ดูแคลอรี่ต่อวัน งบรายสัปดาห์ และโปรตีนตามระดับกิจกรรมของคุณ',
    guide: TDEE_TH_GUIDE,
  },
  id: {
    ...idTdee,
    metaDescription:
      'Kalkulator TDEE Indonesia: cara menghitung TDEE dan BMR dengan Mifflin-St Jeor. Lihat kalori harian, anggaran mingguan, dan protein.',
    guide: TDEE_ID_GUIDE,
  },
  ms: {
    ...msTdee,
    metaDescription:
      'Kalkulator TDEE Malaysia: cara kira TDEE dan BMR dengan Mifflin-St Jeor. Lihat kalori harian, bajet mingguan dan protein mengikut aktiviti anda.',
    guide: TDEE_MS_GUIDE,
  },
  ru: ruTdee,
  km: kmTdee,
  my: myTdee,
  ar: arTdee,
};

/** The same four sources in every language; titles stay in their original English. */
export const TDEE_SOURCES = [
  {
    label: 'Mifflin MD et al. (1990). A new predictive equation for resting energy expenditure in healthy individuals. American Journal of Clinical Nutrition, 51(2):241–247.',
    href: 'https://doi.org/10.1093/ajcn/51.2.241',
  },
  {
    label: 'FAO/WHO/UNU (2004). Human energy requirements: report of a joint expert consultation. Chapter 5.',
    href: 'https://www.fao.org/4/y5686e/y5686e07.htm',
  },
  {
    label: 'Jäger R et al. (2017). International Society of Sports Nutrition position stand: protein and exercise. Journal of the International Society of Sports Nutrition, 14:20.',
    href: 'https://doi.org/10.1186/s12970-017-0177-8',
  },
  {
    label: 'Hall KD et al. (2011). Quantification of the effect of energy imbalance on bodyweight. The Lancet, 378(9793):826–837.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/',
  },
] as const;
