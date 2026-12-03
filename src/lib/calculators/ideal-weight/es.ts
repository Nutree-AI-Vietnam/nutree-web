import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_ES: IdealWeightCopy = {
  metaTitle: 'Calculadora de peso saludable y peso ideal | Nutree',
  metaDescription:
    'Consulta el rango de peso que corresponde a un IMC de 18,5–24,9 para tu altura, junto a cuatro fórmulas clásicas de peso ideal como estimaciones históricas.',
  h1: 'Calculadora de peso saludable',
  intro:
    'Indica tu sexo y tu altura para ver el rango de peso que corresponde a un IMC de 18,5–24,9 con tu altura. Debajo aparecen cuatro fórmulas clásicas de «peso ideal» como estimaciones históricas. No existe un único peso ideal.',
  form: {
    legend: 'Tus datos',
    outOfRange: 'La herramienta es para adultos con una altura de 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Tu resultado',
    rangeTitle: 'Rango de peso con IMC 18,5–24,9 (OMS)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'Es el rango de IMC de 18,5–24,9 de la OMS para adultos aplicado a tu altura. Es la referencia de salud de esta página.',
    classicTitle: 'Fórmulas clásicas (estimaciones históricas)',
    classicNote:
      'Estas fórmulas se construyeron a partir de tablas de altura y peso y para dosificar medicamentos, no como objetivos de salud. Convierten una altura en un solo número e ignoran la edad, la complexión y el origen étnico. Se muestran solo como referencia.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'Las fórmulas clásicas están escritas para alturas desde 5 pies (152,4 cm), así que no se muestran con esta altura. El rango de IMC de arriba sigue siendo válido.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'El rango es el peso con IMC 18,5 y con IMC 24,9 para tu altura, es decir, IMC × altura en metros al cuadrado. El IMC 18,5–24,9 está dentro del «rango normal» de la clasificación de adultos de la OMS (18,50–24,99), y los valores son los mismos para hombres y mujeres. Por ejemplo, con 1,70 m el rango va de 18,5 × 2,89 = 53,5 kg a 24,9 × 2,89 = 72,0 kg.',
      'Las cuatro fórmulas clásicas estiman el peso solo a partir de la altura, como una constante más una cantidad por cada pulgada por encima de 5 pies. Devine (1974): hombres 50 kg + 2,3 kg por pulgada, mujeres 45,5 kg + 2,3 kg por pulgada. Robinson (1983): hombres 52 kg + 1,9 kg, mujeres 49 kg + 1,7 kg. Miller (1983): hombres 56,2 kg + 1,41 kg, mujeres 53,1 kg + 1,36 kg. Hamwi (1964): hombres 106 lb + 6 lb, mujeres 100 lb + 5 lb, convertidas aquí a kilogramos.',
      'Pai y Paloucek (2000) rastrearon el origen de estas ecuaciones hasta las tablas de altura y peso y la dosificación de fármacos. Las ecuaciones de Devine coinciden con una vieja regla práctica de esas tablas, y las ecuaciones posteriores ajustadas a tablas de seguros salieron parecidas. Coinciden entre sí porque las tablas de las que proceden coinciden en líneas generales, no porque definan un peso saludable.',
      'Como cada fórmula da un solo número para una altura, ninguna puede decirte cuál es un peso saludable para ti. El rango de IMC es la referencia de salud que se usa en esta página, y tiene sus propios límites, descritos más abajo.',
    ],
  },
  limits: {
    title: 'Límites de esta calculadora',
    text: 'No existe un único peso ideal. El IMC usa solo altura y peso, así que no distingue el músculo de la grasa ni muestra dónde se almacena la grasa, y los valores de la OMS no cambian con la edad ni con el sexo. La OMS señala que un mismo IMC puede no equivaler al mismo grado de adiposidad en poblaciones distintas. Las fórmulas clásicas se construyeron para dosificar fármacos, y los clínicos que aún las usan prefieren un rango de pesos a un solo número. La herramienta es para adultos. El resultado es información general, no un consejo médico ni un diagnóstico, y no dice que debas ganar o perder peso. Consulta con un médico sobre tu peso, sobre todo si estás embarazada, tienes menos de 18 años, una enfermedad o antecedentes de un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuál es mi peso ideal?',
      answer:
        'No existe un único peso ideal. Esta página muestra el rango de peso que corresponde a un IMC de 18,5–24,9 con tu altura, que es el rango de referencia de la OMS para adultos, y cuatro fórmulas clásicas como estimaciones históricas.',
    },
    {
      question: '¿Por qué las cuatro fórmulas dan números distintos?',
      answer:
        'Proceden de tablas y reglas prácticas diferentes. Devine y Hamwi son reglas sencillas, mientras que Robinson y Miller se ajustaron a las tablas de altura y peso de Metropolitan Life de 1959 y 1983. Con 170 cm, los cuatro números se diferencian en menos de 2 kg, algo pequeño frente a la amplitud del rango de IMC.',
    },
    {
      question: '¿Son estas fórmulas objetivos de salud?',
      answer:
        'No. Se construyeron a partir de tablas de altura y peso y para dosificar fármacos, donde se usaron como sustituto de la masa corporal magra. No se diseñaron para decir qué peso es el más saludable, y aquí la referencia de salud es el rango de IMC.',
    },
    {
      question: '¿Por qué el rango de IMC es tan amplio?',
      answer:
        'Las personas de la misma altura tienen complexiones distintas, así que un solo peso no sirve para todas. Con 1,70 m el rango va de 53,5 kg a 72,0 kg, una amplitud de unos 18 kg. Cualquier peso dentro del rango da un IMC entre 18,5 y 24,9.',
    },
    {
      question: '¿Por qué faltan las fórmulas clásicas con mi altura?',
      answer:
        'Están escritas para alturas desde 5 pies (152,4 cm), porque suman una cantidad fija por cada pulgada por encima de esa altura. Por debajo de 152,4 cm, la herramienta muestra solo el rango de IMC.',
    },
  ],
};
