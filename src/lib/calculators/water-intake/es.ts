import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_ES: WaterIntakeCopy = {
  metaTitle: 'Calculadora de ingesta de agua: EFSA y EE. UU. | Nutree',
  metaDescription:
    'Mira la ingesta adecuada de agua total al día según la EFSA y las Academias Nacionales de EE. UU., por sexo, embarazo o lactancia, en litros y vasos.',
  h1: 'Calculadora de ingesta de agua',
  intro:
    'Elige tu grupo para ver la ingesta adecuada de agua total al día según dos referencias publicadas, lado a lado: la EFSA en Europa y las Academias Nacionales en Estados Unidos.',
  form: {
    legend: 'Tus datos',
    group: 'Grupo',
    groups: { woman: 'Mujer', man: 'Hombre', pregnant: 'Mujer embarazada', breastfeeding: 'Mujer que da el pecho' },
    reference: 'Referencia que mostrar',
    references: { both: 'Ambas lado a lado', efsa: 'EFSA (Europa)', nam: 'Academias Nacionales (EE. UU.)' },
    adultsOnly: 'Los valores son para adultos (EFSA: de 18 años en adelante). Los niños y adolescentes tienen otros valores que esta página no muestra.',
  },
  result: {
    title: 'Valores de referencia',
    efsaTitle: 'EFSA, Autoridad Europea de Seguridad Alimentaria (2010)',
    efsaNote: 'Ingesta adecuada de agua total: agua para beber, otras bebidas y el agua de los alimentos.',
    namTitle: 'Academias Nacionales de EE. UU. (2004)',
    namNote: 'Ingesta adecuada de agua total para personas sanas, sedentarias y en climas templados.',
    total: 'Agua total al día',
    litres: (litres) => `${litres} L`,
    drinksShare: (percent) => `De las bebidas (alrededor del ${percent} %)`,
    drinks: 'En vasos',
    glasses: (glasses, ml) => `Unos ${glasses} vasos de ${ml} ml`,
    efsaNoSplit: 'Esta página no divide el valor de la EFSA entre bebidas y alimentos.',
    namNotShown: 'Esta página no muestra un valor de las Academias Nacionales para el embarazo ni la lactancia.',
    heatNote:
      'Las necesidades de agua aumentan con el calor y con el ejercicio. Estos valores no cubren esos casos y esta página no da ninguna cifra para ellos.',
  },
  how: {
    title: 'Cómo funciona',
    paragraphs: [
      'Esta página no calcula a partir de tu peso ni de tu actividad. Muestra dos ingestas adecuadas publicadas para el grupo que elijas, lado a lado, para que veas que las autoridades dan cifras distintas.',
      'La EFSA (2010) fija una ingesta adecuada de agua total para adultos de 18 años o más de 2,0 L al día para las mujeres y 2,5 L para los hombres, 2,3 L en el embarazo y 2,7 L durante la lactancia. La tabla de la EFSA indica que los valores incluyen el agua de bebidas de todo tipo, incluidos el agua potable y el agua mineral, y la humedad de los alimentos.',
      'Las Academias Nacionales de EE. UU. (2004) dan unos 2,7 L de agua total al día para las mujeres y 3,7 L para los hombres, para personas sanas, sedentarias y en climas templados. Afirman que alrededor del 80 por ciento del agua total de las personas procede del agua para beber y de las bebidas, incluidas las que llevan cafeína, y el otro 20 por ciento de los alimentos. La página aplica esa proporción para mostrar solo las bebidas: el 80 % de 2,7 L son 2,2 L, y el 80 % de 3,7 L son 3,0 L.',
      'Los vasos son de 250 ml, un tamaño elegido para esta página. Solo en bebidas, 2,2 L son unos 9 vasos y 3,0 L unos 12 vasos.',
      'Para leer el resultado: las cifras de las Academias Nacionales son más altas que las de la EFSA. Esta página no dice cuál es la correcta; muestra ambas para que veas la diferencia. Las dos son totales que incluyen los alimentos, no un objetivo solo para las bebidas.',
    ],
  },
  limits: {
    title: 'Límites de esta calculadora',
    text: 'Son valores de referencia para adultos sanos, no un objetivo ni una prescripción. Describen el agua total de bebidas y alimentos juntos, no solo de las bebidas. Las necesidades de agua aumentan con el calor y con el ejercicio, y esta página no da cifras para esos casos. Los niños, los adolescentes y las personas con una enfermedad pueden tener otras necesidades. El resultado es información general, no un consejo médico ni un diagnóstico. Consulta con un médico o un dietista-nutricionista cuánto beber, sobre todo si estás embarazada, eres menor de 18 años, tienes una enfermedad o has tenido un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuánta agua debo beber al día?',
      answer:
        'Esta página no fija un objetivo personal. La ingesta adecuada de agua total de la EFSA es de 2,0 L al día para las mujeres y 2,5 L para los hombres, y la de las Academias Nacionales de EE. UU. es de unos 2,7 L y 3,7 L. Estas cifras incluyen el agua de los alimentos, así que solo en bebidas es menos: las Academias Nacionales indican que alrededor del 80 por ciento del agua total procede de las bebidas.',
    },
    {
      question: '¿Por qué la EFSA y las Academias Nacionales dan cifras distintas?',
      answer:
        'Son revisiones independientes de organismos distintos, y las cifras de las Academias Nacionales son más altas que las de la EFSA. Esta página no dice cuál es la correcta; muestra ambas. Toma cualquiera como una referencia, no como una regla para tu propio cuerpo.',
    },
    {
      question: '¿Cuentan el café y el té?',
      answer:
        'Las Academias Nacionales indican que alrededor del 80 por ciento del agua total procede del agua para beber y de las bebidas, incluidas las que llevan cafeína. La tabla de la EFSA cuenta el agua de bebidas de todo tipo. Ambas cuentan las bebidas dentro del agua total.',
    },
    {
      question: '¿Necesito más agua cuando hago ejercicio o hace calor?',
      answer:
        'Sí, las necesidades de agua aumentan con el calor y con el ejercicio. Las Academias Nacionales indican que las personas muy activas y las que viven en climas cálidos pueden necesitar más que sus cifras. Esta página no da ninguna cifra para ello.',
    },
    {
      question: '¿Cambian los valores en el embarazo y la lactancia?',
      answer:
        'La ingesta adecuada de la EFSA es de 2,3 L al día en el embarazo y 2,7 L durante la lactancia, frente a 2,0 L para otras mujeres. Esta página no muestra un valor de las Academias Nacionales para esos grupos. Pregunta a tu médico o a tu matrona qué te conviene.',
    },
  ],
};
