import type { BmiCopy } from '../types';

export const BMI_ES: BmiCopy = {
  metaTitle: 'Calculadora de IMC: índice de masa corporal según la OMS | Nutree',
  metaDescription:
    'Calcula tu IMC con tu estatura y peso, consulta la categoría de adultos de la OMS, los puntos de acción para poblaciones asiáticas y el rango de peso para tu estatura.',
  h1: 'Calculadora de IMC (índice de masa corporal)',
  intro:
    'Introduce tu edad, estatura y peso para obtener tu índice de masa corporal (IMC) y su categoría para adultos según la Organización Mundial de la Salud (OMS).',
  form: {
    legend: 'Tus datos',
    asian: 'Mostrar también los puntos de acción de la OMS para poblaciones asiáticas',
    asianHint: 'La OMS observó que muchas personas asiáticas ya tienen mayor riesgo de diabetes de tipo 2 y de enfermedad cardiovascular con un IMC inferior a 25.',
    outOfRange: 'La herramienta es para adultos de 18 a 100 años, de 120 a 230 cm de estatura y de 30 a 300 kg de peso.',
  },
  result: {
    title: 'Tu resultado',
    bmi: 'IMC',
    category: 'Categoría de la OMS',
    healthy: 'Peso con un IMC de 18,5 a 24,9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: 'Tu IMC está por debajo del primer punto de acción para poblaciones asiáticas (23,0).',
    asianReached: (point) =>
      `Tu IMC ha alcanzado el punto ${point} de los puntos de acción de la OMS para poblaciones asiáticas (23,0; 27,5; 32,5; 37,5).`,
  },
  categories: {
    underweight: 'Bajo peso',
    normal: 'Rango normal',
    overweight: 'Sobrepeso (preobesidad)',
    obese1: 'Obesidad de clase I',
    obese2: 'Obesidad de clase II',
    obese3: 'Obesidad de clase III',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'El IMC es el peso en kilogramos dividido entre la estatura en metros al cuadrado. Por ejemplo, 65 kg y 1,70 m dan 65 ÷ 2,89 = 22,5.',
      'La OMS clasifica a los adultos así: menos de 18,50 es bajo peso; de 18,50 a 24,99, rango normal; de 25,00 a 29,99, sobrepeso (preobesidad); de 30,00 a 34,99, obesidad de clase I; de 35,00 a 39,99, clase II; y 40,00 o más, clase III. Estos valores son iguales para hombres y mujeres y para todas las edades.',
      'En 2004, una consulta de expertos de la OMS mantuvo estos puntos de corte como clasificación internacional e identificó otros puntos de acción de salud pública para poblaciones asiáticas en 23,0; 27,5; 32,5 y 37,5. La herramienta te indica qué punto has alcanzado; no cambia la categoría anterior.',
      'El rango de peso es el peso correspondiente a un IMC de 18,5 y de 24,9 para la estatura que introduzcas.',
    ],
  },
  limits: {
    title: 'Límites del IMC',
    text: 'El IMC solo usa la estatura y el peso, así que no distingue el músculo de la grasa ni indica dónde se acumula la grasa. Un mismo IMC puede corresponder a cantidades distintas de grasa corporal, y los valores de la OMS no cambian con la edad, por lo que en personas mayores la cifra es solo orientativa. El IMC es para adultos, no para niños y adolescentes; las mujeres embarazadas y los deportistas deben evaluarse de otra manera. El resultado es información general, no un consejo médico ni un diagnóstico. Consulta a un médico sobre tu peso, sobre todo si estás embarazada, tienes alguna enfermedad o antecedentes de trastorno alimentario.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué IMC es normal?',
      answer:
        'Según la clasificación de adultos de la OMS, un IMC de 18,5 a 24,99 está en el rango normal. Para poblaciones asiáticas, la OMS añade un punto de acción en 23,0, porque muchas personas asiáticas ya tienen mayor riesgo de diabetes de tipo 2 y de enfermedad cardiovascular con un IMC inferior a 25.',
    },
    {
      question: '¿Cómo se calcula el IMC?',
      answer:
        'El IMC es el peso en kilogramos dividido entre el cuadrado de la estatura en metros. Una persona de 65 kg y 1,70 m tiene un IMC de unos 22,5.',
    },
    {
      question: '¿Por qué el IMC puede no reflejar bien mi cuerpo?',
      answer:
        'El IMC no distingue el músculo de la grasa, así que una persona musculosa puede tener un IMC alto con poca grasa corporal. Tampoco indica dónde se almacena la grasa: la grasa abdominal conlleva más riesgo metabólico que la de caderas y muslos, por eso la OMS indica que el IMC debe leerse junto con una medida de la distribución de la grasa, como el perímetro de la cintura. El IMC no se aplica a mujeres embarazadas ni a deportistas.',
    },
    {
      question: '¿Qué debo hacer con el resultado de mi IMC?',
      answer:
        'Tómalo como una cifra de referencia junto a tu perímetro de cintura, tu salud y tu estilo de vida, y consulta a un médico si tienes dudas. Esta herramienta no te aconseja subir ni bajar de peso.',
    },
  ],
};
