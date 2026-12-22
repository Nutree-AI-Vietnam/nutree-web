import type { BodyFatCopy } from './types';

export const BODY_FAT_ES: BodyFatCopy = {
  metaTitle: 'Calculadora de grasa corporal: método de la Marina | Nutree',
  metaDescription:
    'Calculadora de grasa corporal: calcula el porcentaje (Marina de EE. UU.) con altura, cuello y cintura, cadera en mujeres, y masa grasa y magra si das el peso.',
  h1: 'Calculadora de grasa corporal',
  intro:
    'Introduce tu altura, cuello y cintura (y cadera, si eres mujer) para obtener una estimación de la grasa corporal con el método de circunferencias de la Marina de Estados Unidos. Es una estimación con un error de varios puntos porcentuales, no una medición.',
  form: {
    legend: 'Tus medidas',
    neck: 'Cuello',
    waist: 'Cintura',
    hip: 'Cadera',
    optional: 'opcional',
    measureTitle: 'Cómo medir',
    measure: {
      height: 'Altura: de pie, derecho y sin zapatos.',
      neck: 'Cuello: mide justo por debajo de la laringe (nuez), con la cinta apoyada plana sobre la piel.',
      waist: 'Cintura: mide en la parte más estrecha del torso, con la cinta horizontal y plana sobre la piel.',
      waistMale: 'Cintura: mide a la altura del ombligo, con la cinta horizontal y plana sobre la piel.',
      hip: 'Cadera: mide alrededor de la parte más ancha de los glúteos, con la cinta horizontal.',
    },
    outOfRange:
      'Revisa las medidas. La herramienta acepta una altura de 120–230 cm (47–91 in), un cuello de 20–70 cm (8–28 in), una cintura de 40–250 cm (16–98 in) y una cadera de 50–250 cm (20–98 in).',
    failures: {
      'waist-not-above-neck': 'La cintura (más la cadera, en mujeres) debe ser mayor que el cuello. Revisa estas medidas.',
      implausible: 'Estas medidas dan un valor que el método no puede expresar. Revísalas.',
    },
  },
  result: {
    title: 'Tu resultado',
    bodyFat: 'Grasa corporal estimada',
    percent: '%',
    fatMass: 'Masa grasa estimada',
    leanMass: 'Masa magra estimada',
    estimateNote:
      'Es una estimación. El error estándar del método se sitúa en 3 a 4 puntos porcentuales de grasa corporal, por lo que un valor medido puede ser varios puntos mayor o menor. Una densitometría DEXA o una medición similar da un valor medido.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'El método de la Marina de EE. UU. estima la densidad corporal a partir de circunferencias y altura, y luego la convierte en grasa corporal con la ecuación de Siri: % de grasa = 495 ÷ densidad − 450. Las ecuaciones son de Hodgdon y Beckett (Naval Health Research Center, 1984), que las desarrollaron con una muestra de marineros.',
      'Con las longitudes en centímetros y logaritmos en base 10, la densidad en hombres es 1,0324 − 0,19077 × log10(cintura − cuello) + 0,15456 × log10(altura). En mujeres es 1,29579 − 0,35004 × log10(cintura + cadera − cuello) + 0,22100 × log10(altura).',
      'Por ejemplo, un hombre de 178 cm con 38 cm de cuello y 86 cm de cintura tiene cintura − cuello = 48 cm. Su densidad es 1,0324 − 0,19077 × 1,6812 + 0,15456 × 2,2504 = 1,0595, así que la grasa corporal es 495 ÷ 1,0595 − 450 = 17,2 %.',
      'Si introduces también tu peso, la herramienta lo multiplica por el porcentaje estimado para obtener la masa grasa y lo resta para obtener la masa magra, que es todo lo que no es grasa: músculo, hueso, agua y órganos.',
      'La herramienta te da el número y el error del método, y no le pone ninguna etiqueta de categoría.',
    ],
  },
  limits: {
    title: 'Límites de esta calculadora',
    text: 'Toda cifra es una estimación. El error estándar de la estimación del método se sitúa en 3 a 4 puntos porcentuales de grasa corporal. En un estudio con marines de EE. UU. el método tendió a dar valores altos en personas delgadas y bajos en personas con más grasa, y en un estudio de 2023 con reclutas leyó de media unos 6 puntos por debajo de la DXA, de modo que el error no es solo aleatorio. Los autores del estudio con marines concluyeron que el método no sirve cuando se necesita una medición cuantitativa de la composición corporal. Dónde y cómo se coloque la cinta también cambia el resultado. La herramienta es para adultos. El resultado es información general, no un consejo médico ni un diagnóstico, y no dice cómo debería ser tu cuerpo. Consulta con un médico u otro profesional de la salud sobre la composición corporal, sobre todo si estás embarazada, tienes menos de 18 años, una enfermedad o antecedentes de un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué precisión tiene el método de grasa corporal de la Marina?',
      answer:
        'Su error estándar de la estimación se sitúa en 3 a 4 puntos porcentuales de grasa corporal, y observadores entrenados repiten las medidas con una diferencia de alrededor de 1 punto. Frente a la DXA ha dado valores tanto mayores como menores según el grupo, así que toma el resultado como una estimación aproximada.',
    },
    {
      question: '¿La herramienta dice si mi número es bueno o malo?',
      answer:
        'No. Da un número, no un veredicto. Una estimación con un error de varios puntos dice poco de una persona concreta, y una etiqueta de categoría sugeriría más precisión de la que tiene el método. Si te preocupa tu composición corporal o tu salud, consulta con un médico.',
    },
    {
      question: '¿Cómo me mido el cuello, la cintura y la cadera?',
      answer:
        'Usa una cinta flexible apoyada plana sobre la piel. Mide el cuello justo debajo de la laringe. Mide la cintura a la altura del ombligo en hombres y en la parte más estrecha del torso en mujeres. En mujeres, mide la cadera alrededor de la parte más ancha de los glúteos. Mide la altura de pie y sin zapatos.',
    },
    {
      question: '¿Por qué en hombres la cintura debe ser mayor que el cuello?',
      answer:
        'La ecuación usa el logaritmo de cintura menos cuello, que solo existe si esa diferencia es mayor que cero. Si la herramienta no muestra resultado, comprueba que mediste ambos puntos y los introdujiste en las mismas unidades.',
    },
    {
      question: '¿En qué se diferencia del IMC?',
      answer:
        'El IMC usa solo peso y altura. Este método usa la altura y las circunferencias, y el peso es opcional: solo sirve para repartir tu peso en masa grasa y masa magra. Ambos son estimaciones y ninguno es un diagnóstico.',
    },
  ],
};
