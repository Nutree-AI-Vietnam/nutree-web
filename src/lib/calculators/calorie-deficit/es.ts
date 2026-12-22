import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_ES: CalorieDeficitCopy = {
  metaTitle: 'Calculadora de déficit calórico: objetivo diario | Nutree',
  metaDescription:
    'Calculadora de déficit calórico: para un ritmo de 0,25 a 1 kg por semana calcula las calorías de mantenimiento, el déficit diario y el objetivo de calorías.',
  h1: 'Calculadora de déficit calórico',
  intro:
    'Introduce tus datos y elige un ritmo para ver tus calorías de mantenimiento estimadas, el déficit diario de ese ritmo y el objetivo diario que resulta, con la regla práctica en que se basa y sus límites.',
  form: {
    legend: 'Tus datos',
    pace: 'Ritmo',
    paceOption: (amount, unit) => `${amount} ${unit} por semana`,
    outOfRange: 'La herramienta es para adultos de 18 a 80 años, de 130 a 220 cm de estatura y de 35 a 250 kg de peso.',
  },
  result: {
    title: 'Tu resultado',
    maintenance: 'Mantenimiento estimado',
    deficit: 'Déficit diario para este ritmo',
    target: 'Objetivo diario',
    below: 'Por debajo del mantenimiento',
    perDay: 'kcal/día',
    belowValue: (percent) => `${percent} %`,
    floorTitle: 'Ingesta mínima que se muestra',
    floorText: (floor, sex) =>
      `Con este ritmo, el objetivo quedaría por debajo de ${floor} kcal al día, la ingesta más baja que Harvard Health Publishing indica para ${
        sex === 'female' ? 'las mujeres' : 'los hombres'
      } sin la supervisión de un profesional de la salud. Por eso la herramienta muestra ese mínimo, no una recomendación: el ritmo que elegiste es demasiado rápido para tu tamaño corporal.`,
    slowerPace: (pace) => `Un ritmo más lento, ${pace}, mantendría el objetivo igual o por encima del mínimo.`,
    noPaceFits:
      'Incluso el ritmo más lento de aquí quedaría por debajo del mínimo. Habla con un médico o con un dietista-nutricionista.',
    fastNote:
      'Este ritmo es más rápido que el de 1 a 2 libras (unos 0,45–0,9 kg) por semana que los CDC describen como gradual y constante.',
    adaptNote:
      'La pérdida de peso real es más lenta de lo que predice esta regla práctica: al bajar de peso el cuerpo se adapta y gasta menos energía, así que el mismo déficit quita menos con el tiempo.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'Las calorías de mantenimiento son tu gasto en reposo según la ecuación de Mifflin–St Jeor (construida con mediciones de 498 adultos) multiplicado por el valor central de la banda de la FAO/OMS/UNU para tu nivel de actividad. Es la misma cifra que muestra la calculadora de TDEE.',
      'Se considera que la grasa corporal contiene unas 7.700 kcal por kilogramo, la forma métrica de la regla práctica de «3.500 kcal por libra». El déficit diario es el ritmo multiplicado por 7.700 y dividido entre siete días. Por ejemplo, 0,5 kg por semana son 0,5 × 7.700 ÷ 7 = 550 kcal al día.',
      'Harvard Health Publishing indica que la ingesta no debería bajar de 1.200 kcal al día en las mujeres ni de 1.500 kcal en los hombres, salvo bajo la supervisión de un profesional de la salud. Si el objetivo diario fuera menor, la herramienta muestra ese mínimo en lugar del objetivo, indica que el ritmo es demasiado rápido para tu tamaño corporal y sugiere uno más lento.',
      'Cómo leer el resultado: el objetivo diario es el mantenimiento menos el déficit, y el porcentaje indica cuánto queda por debajo del mantenimiento. Los CDC describen como gradual y constante un ritmo de 1 a 2 libras (0,45–0,9 kg) por semana, y señalan que quienes pierden peso a ese ritmo tienen más probabilidades de mantenerlo; la opción de 1 kg es más rápida que ese intervalo y se marca como tal.',
      'La regla práctica es una simplificación. Hall y colaboradores (2011) muestran que ignora la adaptación del cuerpo a la pérdida de peso y que la respuesta a un cambio en la ingesta es lenta, con una vida media de alrededor de un año, de modo que la pérdida real es menor que la del cálculo.',
    ],
  },
  limits: {
    title: 'Límites de la calculadora',
    text: 'Todas las cifras son estimaciones. Las calorías de mantenimiento varían de una persona a otra, el nivel de actividad es una banda amplia y la regla de las 7.700 kcal no describe cómo responde un cuerpo real durante semanas y meses. La herramienta es para adultos; no sirve para niños y adolescentes, embarazadas o mujeres que dan el pecho, ni para personas con una enfermedad. El resultado es información general, no un consejo médico, un diagnóstico ni un plan, y no dice que debas perder peso. Consulta con un médico o un dietista-nutricionista antes de reducir calorías, sobre todo si estás embarazada, eres menor de 18 años, tienes una enfermedad o has tenido un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué déficit calórico supone un ritmo de 0,5 kg por semana?',
      answer:
        'Según la regla práctica de que un kilogramo de grasa corporal contiene unas 7.700 kcal, 0,5 kg por semana equivalen a un déficit de 0,5 × 7.700 ÷ 7 = 550 kcal al día. La calculadora redondea cada cifra a las 10 kcal más cercanas.',
    },
    {
      question: '¿Por qué mi pérdida de peso es más lenta que la que indica la calculadora?',
      answer:
        'Porque la regla de 7.700 kcal por kilogramo ignora la adaptación del cuerpo. Al bajar de peso el cuerpo gasta menos energía, y Hall y colaboradores (2011) encontraron que la respuesta a un cambio en la ingesta es lenta, con una vida media de alrededor de un año. Toma el ritmo como una estimación máxima, no como una promesa.',
    },
    {
      question: '¿Cuál es el mínimo de calorías que debería comer?',
      answer:
        'Harvard Health Publishing indica que la ingesta no debería bajar de 1.200 kcal al día en las mujeres ni de 1.500 kcal en los hombres, salvo bajo la supervisión de un profesional de la salud. Esta herramienta nunca muestra un objetivo por debajo de esos mínimos.',
    },
    {
      question: '¿Cuándo es demasiado rápido?',
      answer:
        'Los CDC describen como gradual y constante un ritmo de 1 a 2 libras (0,45–0,9 kg) por semana y señalan que quienes pierden peso a ese ritmo tienen más probabilidades de mantenerlo. La herramienta marca la opción de 1 kg por semana como más rápida que ese intervalo, y marca cualquier ritmo que te lleve por debajo del mínimo.',
    },
    {
      question: '¿Qué tan exacta es la cifra de mantenimiento?',
      answer:
        'Es una estimación con la ecuación de Mifflin–St Jeor y una banda de actividad típica, así que tus necesidades reales pueden ser distintas. Si tu peso se mantiene estable durante unas semanas, las calorías que comes en ese tiempo son una guía mejor de tu propio mantenimiento.',
    },
  ],
};
