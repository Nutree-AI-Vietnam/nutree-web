import type { MacroCopy } from './types';

export const MACRO_ES: MacroCopy = {
  metaTitle: 'Calculadora de macros: proteínas, hidratos y grasas | Nutree',
  metaDescription:
    'Calculadora de macros para calcular macros diarias: gramos de proteínas, carbohidratos y grasas según tu objetivo y los rangos para adultos.',
  h1: 'Calculadora de macros',
  intro:
    'Introduce tus calorías diarias y tu peso y elige un objetivo para ver los gramos y porcentajes de proteínas, hidratos de carbono y grasas, comparados con los rangos fijados para adultos.',
  form: {
    legend: 'Tus datos',
    calories: 'Calorías al día',
    caloriesUnit: 'kcal',
    calorieHelp: { before: '¿No sabes tus calorías diarias? Prueba la ', between: ' o la ', after: '.' },
    goal: 'Objetivo',
    goalOptions: {
      maintain: { label: 'Mantener', hint: 'Proteínas a 0,83 g por kg de peso, la ingesta segura que da el informe FAO/OMS/UNU para adultos.' },
      lose: { label: 'Perder grasa', hint: 'Proteínas a 2,0 g por kg, el extremo alto del rango de 1,4–2,0 g/kg que da la ISSN para quien hace ejercicio.' },
      build: { label: 'Ganar músculo', hint: 'Proteínas a 1,7 g por kg, el punto medio de ese mismo rango de 1,4–2,0 g/kg.' },
    },
    outOfRange: 'La herramienta es para adultos: de 1.000 a 6.000 kcal al día y de 35 a 250 kg de peso.',
  },
  result: {
    title: 'Tu resultado',
    protein: 'Proteínas',
    carbs: 'Hidratos de carbono',
    fat: 'Grasas',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent} % de las calorías`,
    range: (low, high) => `Rango para adultos ${low}–${high} %`,
    status: { below: 'por debajo', within: 'dentro', above: 'por encima' },
    proteinBasis: (perKg) => `Las proteínas se fijan en ${perKg} g por kg de peso y se cuentan a 4 kcal por gramo.`,
    fatBasis: (fatPercent) =>
      `Las grasas se fijan en el ${fatPercent} % de las calorías y se cuentan a 9 kcal por gramo. Los hidratos reciben el resto, a 4 kcal por gramo.`,
    outsideNote:
      'Con este objetivo y este nivel de calorías, al menos un macronutriente queda fuera del rango para adultos de las Academias Nacionales de EE. UU. La herramienta muestra las cifras tal cual y no las ajusta para que encajen.',
    allCaloriesNote:
      'Las proteínas para este peso usarían todas las calorías, así que las grasas y los hidratos reciben poco o nada. Revisa las calorías y el peso que has introducido.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La herramienta cuenta la energía con los factores generales de Atwater: 4 kcal por gramo de proteína, 4 kcal por gramo de hidratos de carbono y 9 kcal por gramo de grasa (FAO, 2003). Los gramos de cada macronutriente son las calorías que se le asignan divididas entre su factor.',
      'Las proteínas se fijan por kilogramo de peso, con las mismas cifras que la calculadora de proteínas. En «Mantener» son 0,83 g/kg, el nivel de ingesta segura para adultos del Informe técnico 935 de la OMS. En «Perder grasa» y «Ganar músculo» proceden del rango de 1,4–2,0 g/kg que da la Sociedad Internacional de Nutrición Deportiva (ISSN) para quien hace ejercicio: el extremo alto, 2,0 g/kg, para perder grasa, porque la ISSN indica que quien restringe la energía puede necesitar más que las cifras bajas, y el punto medio, 1,7 g/kg, para ganar músculo. La página no añade ninguna cifra de proteínas propia.',
      'Las grasas se fijan en el 25 % de las calorías, un valor que esta herramienta eligió dentro del rango de 20–35 % para adultos, y los hidratos reciben lo que queda. El 25 % es una elección hecha para esta página, no una recomendación de una fuente.',
      'Para leer el resultado: para adultos de 19 años o más, las Dietary Guidelines for Americans 2020–2025 recogen los rangos de las Academias Nacionales como 10–35 % de las calorías en proteínas, 45–65 % en hidratos de carbono y 20–35 % en grasas. Cada línea indica si tu cifra está por debajo, dentro o por encima de su rango. Con el objetivo de perder grasa y pocas calorías, por ejemplo, las proteínas pueden superar el 35 % y los hidratos bajar del 45 %. La herramienta lo dice en lugar de ocultarlo.',
      'Los gramos se redondean al gramo y los porcentajes al número entero; los tres porcentajes suman 100.',
      'Cómo calcular tus macros: parte de las calorías del día y del peso en kilos. Las proteínas salen de los gramos por kilo del objetivo (0,83 en mantener, el nivel de ingesta segura del Informe técnico 935 de la OMS; 2,0 al perder grasa y 1,7 al ganar músculo, dentro del 1,4–2,0 g/kg de la posición de la ISSN de 2017 para quien hace ejercicio). Esas proteínas se cuentan a 4 kcal por gramo. Las grasas se fijan en el 25 % de las calorías, una elección de esta página dentro del 20–35 % para adultos, y se cuentan a 9 kcal por gramo. Los carbohidratos (hidratos de carbono en el resultado) se quedan con las calorías que sobran, a 4 kcal por gramo. Si aún no tienes las calorías, la [calculadora de TDEE](/es/tdee-calculator) estima el gasto diario y la [calculadora de déficit calórico](/es/calorie-deficit-calculator) un objetivo a un ritmo elegido. La [calculadora de proteínas](/es/protein-calculator) usa los mismos gramos por kilo, sin repartir carbohidratos ni grasas.',
      'Ejemplo con los datos con los que abre el formulario: 2.000 kcal, 70 kg y el objetivo Mantener. Las proteínas son 0,83 g × 70 kg = 58,1 g (58 g al redondear) y 232,4 kcal, redondeadas a 232 kcal, un 12 % de las calorías. La tarjeta muestra 58 g y ese 12 %. Las grasas son el 25 % de 2.000 kcal, es decir 500 kcal; a 9 kcal por gramo son 55,6 g y se muestran como 56 g (25 %). Los carbohidratos reciben el resto, 2.000 − 232,4 − 500 = 1.267,6 kcal, unos 316,9 g que se muestran como 317 g (63 %). Los tres porcentajes suman 100 y, con estos datos, cada uno cae dentro del rango para adultos.',
      'El mismo cálculo, con los cinco pasos, los errores más comunes y un ejemplo para cada objetivo, está en [cómo calcular macros](/es/blog/como-calcular-macros).',
    ],
  },
  limits: {
    title: 'Límites de esta calculadora',
    text: 'Estas cifras son estimaciones para un adulto sano, no un plan de comidas. Las proteínas por kilogramo proceden de rangos publicados para adultos en general y para personas que hacen ejercicio, y el peso por sí solo no recoge la edad, la composición corporal ni el entrenamiento. El 25 % de grasa es una elección hecha para esta página. Los rangos son para adultos; no valen para niños y adolescentes, y las mujeres embarazadas o que dan el pecho tienen otras necesidades. El resultado es información general, no un consejo médico ni un diagnóstico. Consulta con un médico o un dietista-nutricionista antes de cambiar tu forma de comer, sobre todo si estás embarazada, eres menor de 18 años, tienes una enfermedad o has tenido un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuántas calorías tiene un gramo de proteína, de hidratos y de grasa?',
      answer:
        'Los factores generales de Atwater que usa la herramienta son 4 kcal por gramo de proteína y de hidratos de carbono y 9 kcal por gramo de grasa. La FAO (2003) los recoge como 17 kJ/g (4,0 kcal/g) y 37 kJ/g (9,0 kcal/g), y describe además factores más detallados para alimentos concretos.',
    },
    {
      question: '¿Cuáles son los rangos de macronutrientes para adultos?',
      answer:
        'Para adultos de 19 años o más, las Dietary Guidelines for Americans 2020–2025 recogen los rangos de las Academias Nacionales como 10–35 % de las calorías en proteínas, 45–65 % en hidratos de carbono y 20–35 % en grasas. La herramienta compara cada resultado con ellos.',
    },
    {
      question: '¿De dónde sale la cifra de proteínas?',
      answer:
        'De las mismas fuentes que la calculadora de proteínas: 0,83 g por kg para adultos (Informe técnico 935 de la OMS) y 1,4–2,0 g por kg para quien hace ejercicio (posición de la ISSN, 2017). La ISSN añade que quien restringe la energía puede necesitar más que el extremo bajo de ese rango; la herramienta no pasa de 2,0 g/kg.',
    },
    {
      question: '¿Por qué mi resultado muestra un macronutriente fuera del rango?',
      answer:
        'Porque las proteínas se fijan según tu peso, no según un porcentaje. Si tus calorías son pocas para tu peso, esas proteínas son una parte grande y los hidratos quedan apretados; si son muchas, las proteínas pueden ser una parte pequeña. La herramienta muestra el resultado tal cual y lo marca.',
    },
    {
      question: 'No sé mis calorías diarias. ¿Qué pongo?',
      answer:
        'Estímalas con la calculadora de TDEE para mantenimiento o con la calculadora de déficit calórico para un objetivo a un ritmo elegido; ambas tienen enlace bajo el campo de calorías. Cualquiera de las dos cifras es una estimación, así que los gramos de macros también lo son.',
    },
    {
      question: '¿Cómo calcular macros?',
      answer:
        'Parte de las calorías del día y del peso. Esta página fija las proteínas en gramos por kilo según el objetivo, las grasas en el 25 % de las calorías y deja el resto en carbohidratos, con 4 kcal por gramo de proteína y de carbohidrato y 9 kcal por gramo de grasa (factores generales de Atwater, FAO 2003). Con los datos iniciales, 2.000 kcal y 70 kg en Mantener, el resultado es 58 g de proteínas, 317 g de carbohidratos y 56 g de grasas.',
    },
    {
      question: '¿Cómo calcular macronutrientes?',
      answer:
        'En esta calculadora, macronutrientes y macros son lo mismo: proteínas, carbohidratos y grasas. Se calculan a partir de las calorías diarias y del peso, y cada porcentaje se compara con el rango para adultos de 19 años o más que recogen las Dietary Guidelines for Americans 2020–2025: 10–35 % de proteínas, 45–65 % de carbohidratos y 20–35 % de grasas.',
    },
    {
      question: '¿Qué es un contador de macros?',
      answer:
        'Un contador de macros suma los gramos de proteínas, carbohidratos y grasas de lo que comes y los pone al lado de un objetivo del día. Esta página no anota comidas: calcula ese objetivo en gramos. Los gramos cambian si cambias las calorías, el peso o la meta.',
    },
    {
      question: '¿Cuántas macros diarias necesito?',
      answer:
        'No hay una sola cifra. Dependen de tus calorías, de tu peso y del objetivo. En el ejemplo de 2.000 kcal y 70 kg para mantener, la página muestra 58 g de proteínas (0,83 g por kg), 317 g de carbohidratos y 56 g de grasas. Esos rangos en porcentaje son para adultos; no sirven para niños ni para el embarazo, y el resultado es información general, no un consejo médico.',
    },
    {
      question: '¿El objetivo cambia las macros diarias?',
      answer:
        'Sí, sobre todo las proteínas. Mantener usa 0,83 g por kg (informe OMS). Perder grasa usa 2,0 g por kg y ganar músculo 1,7 g por kg, los dos dentro del rango 1,4–2,0 g/kg de la ISSN para quien hace ejercicio. Las grasas siguen en el 25 % de las calorías y los carbohidratos se quedan con el resto, así que al subir las proteínas bajan los carbohidratos.',
    },
  ],
};
