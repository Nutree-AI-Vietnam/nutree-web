import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_ES: MicronutrientCopy = {
  metaTitle: 'Calculadora de micronutrientes: hierro y fibra | Nutree',
  metaDescription:
    'Hierro, fibra y potasio al día, con un máximo de sodio y azúcar añadido, según edad y sexo, y el resto de vitaminas y minerales con meta.',
  h1: 'Calculadora de micronutrientes',
  intro:
    'Elige sexo, edad y dieta para ver las metas diarias que usa la app de Nutree: hierro, fibra y potasio, el máximo de sodio y de azúcar añadido, y las demás vitaminas y minerales con meta.',
  form: {
    legend: 'Tus datos',
    diet: 'Dieta',
    diets: {
      mixed: {
        label: 'Con carne o pescado',
        hint: 'El hierro usa la columna de absorción del 15%: más de 90 g de carne o pescado al día, o más de 75 mg de vitamina C.',
      },
      plant: {
        label: 'Vegetariana o vegana',
        hint: 'El hierro usa la columna de absorción del 10%, la de las dietas vegetarianas y veganas.',
      },
    },
    outOfRange: 'Escribe una edad entera de 12 a 120.',
  },
  result: {
    title: 'Metas del día',
    max: 'Máx.',
    vitamins: 'Otras vitaminas',
    minerals: 'Otros minerales',
    note: 'Hierro, fibra, potasio, sodio y azúcar añadido se redondean a un número entero, igual que la tarjeta de la app.',
  },
  nutrients: {
    iron: 'Hierro',
    fiber: 'Fibra',
    potassium: 'Potasio',
    sodium: 'Sodio',
    'added-sugar': 'Azúcar añadido',
    'vitamin-a': 'Vitamina A',
    'vitamin-c': 'Vitamina C',
    'vitamin-d': 'Vitamina D',
    'vitamin-e': 'Vitamina E',
    'vitamin-k': 'Vitamina K',
    thiamin: 'Vitamina B1',
    riboflavin: 'Vitamina B2',
    niacin: 'Vitamina B3',
    'vitamin-b6': 'Vitamina B6',
    folate: 'Folato',
    'vitamin-b12': 'Vitamina B12',
    calcium: 'Calcio',
    magnesium: 'Magnesio',
    phosphorus: 'Fósforo',
    zinc: 'Zinc',
    selenium: 'Selenio',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La página busca una cantidad diaria publicada para el sexo y la edad que indicas. No usa el peso. El sodio y el azúcar añadido no cambian con la edad ni el sexo: cada uno es un tope único desde los 12 años.',
      'Las cifras salen de las ingestas recomendadas de Vietnam de 2016 (Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, con la Decisión 2615/QĐ-BYT). Son las bandas que usa la app de Nutree. Las cinco de la tarjeta de inicio son hierro, fibra, potasio, sodio y azúcar añadido. Las vitaminas y minerales de abajo son las otras metas de la app.',
      'El hierro es la tabla 19. La columna por defecto es la absorción del 15%, para una dieta con más de 90 g de carne o pescado al día o más de 75 mg de vitamina C. Las dietas vegetarianas y veganas usan la del 10%. Las niñas de 12 a 14 años usan la fila de quienes ya menstrúan. Los hombres de 20 a 49 años están en 7,9 mg en la tabla; la tarjeta de la app lo redondea a 8 mg, y esta página hace lo mismo con las cinco cantidades de la tarjeta.',
      'La fibra es la tabla 15. Los hombres de 20 a 49 años están en 38 g al día y las mujeres de 20 a 49 años en 25 g. Para los chicos de 12 a 14 años el libro imprime 29–31 g; esta página usa 31 g, el extremo alto de ese intervalo. El potasio es la ingesta adecuada del apéndice 7, no la meta dietética por encima de 3.510 mg: 2.500 mg en hombres y 2.000 mg en mujeres desde los 20 años.',
      'El sodio es la meta dietética del apéndice 7: menos de 2.000 mg al día, unos 5 g de sal, desde los 12 años. El azúcar añadido es un fijo de 25 g. El apartado 4.3 del libro cita a la OMS: azúcares libres por debajo del 10% de la energía, y por debajo del 5% como reducción adicional. El 5% de 2.000 kcal son 25 g. La app aplica esos 25 g a todas las edades y sexos, y esta página también.',
    ],
  },
  limits: {
    title: 'Límites de esta página',
    text: 'Los resultados son valores de referencia para la población, para personas que no están embarazadas ni en período de lactancia. Son información general, no una pauta, un diagnóstico ni una promesa sobre la salud. Las tablas usadas aquí empiezan a los 12 años, y quien tenga menos de 18 debería consultar a un médico o a un dietista antes de tomar un número como meta propia. Consulta a un profesional si estás embarazada, das el pecho, tienes menos de 18 años, una enfermedad o antecedentes de un trastorno de la conducta alimentaria. La página no mide lo que comiste y no muestra la grasa saturada, que la app limita a partir de las calorías del día.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué micronutrientes cubre?',
      answer:
        'Los cinco primeros son los de la tarjeta de inicio de Nutree: hierro, fibra, potasio y un máximo de sodio y de azúcar añadido. Las vitaminas y minerales de abajo son las otras metas diarias que la app fija con las mismas tablas vietnamitas de 2016.',
    },
    {
      question: '¿Por qué un hombre de 30 años tiene 8 mg de hierro?',
      answer:
        'La tabla 19 imprime 7,9 mg al día para hombres de 20 a 49 años en la columna de absorción del 15%. La tarjeta de la app lo redondea a un entero, 8 mg. Las mujeres de 20 a 49 años están en 17,4 mg en la tabla, y aquí se muestran 17 mg.',
    },
    {
      question: '¿Por qué el azúcar añadido es 25 g para todo el mundo?',
      answer:
        'La app usa un solo tope, 25 g de azúcar añadido al día, a cualquier edad. Es el 5% de 2.000 kcal, la reducción adicional citada en el apartado 4.3 del libro de 2016. No se recalcula con tu propia meta de calorías.',
    },
    {
      question: '¿La página cubre el embarazo?',
      answer:
        'No. Estas bandas son para personas que no están embarazadas ni en período de lactancia. El libro de 2016 tiene filas aparte para el embarazo y la lactancia. Consúltalas con un médico o un dietista.',
    },
    {
      question: '¿Qué cambia en una dieta vegetariana?',
      answer:
        'Solo el hierro. La página pasa a la columna de absorción del 10%. Para una mujer de 30 años esa columna es 26,1 mg, que se muestra como 26 mg. El resto de nutrientes se queda en las mismas filas.',
    },
  ],
};
