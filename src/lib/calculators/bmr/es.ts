import type { BmrCopy } from './types';

export const BMR_ES: BmrCopy = {
  metaTitle: 'Calculadora de TMB: tres ecuaciones lado a lado | Nutree',
  metaDescription:
    'Estima tu tasa metabólica basal con Mifflin-St Jeor, Harris-Benedict revisada y, con el porcentaje de grasa, Katch-McArdle, lado a lado y con fuentes.',
  h1: 'Calculadora de TMB (tasa metabólica basal)',
  intro:
    'Introduce tus datos para ver tu tasa metabólica basal (TMB), la energía que gasta tu cuerpo en reposo, según tres ecuaciones publicadas lado a lado.',
  form: {
    legend: 'Tus datos',
    bodyFat: 'Grasa corporal (opcional)',
    bodyFatHint: 'Solo la ecuación de Katch-McArdle la usa. Déjala vacía para ver las otras dos.',
    bodyFatInvalid: 'La grasa corporal debe estar entre el 3 % y el 60 %. No se muestra el valor de Katch-McArdle.',
    outOfRange: 'La herramienta es para adultos de 18 a 80 años, de 130 a 220 cm de altura y de 35 a 250 kg.',
  },
  result: {
    title: 'Tu resultado',
    perDay: 'kcal/día',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'La ecuación que usa la calculadora de TDEE.',
    harris: 'Harris-Benedict revisada',
    harrisNote: 'Roza y Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Usa tu masa magra: el peso menos la grasa corporal.',
    katchMissing: 'Introduce tu grasa corporal para ver esta.',
    why: 'Las ecuaciones difieren porque cada una se ajustó a un grupo distinto de personas y usa datos distintos: dos usan sexo, edad, altura y peso, mientras que Katch-McArdle usa solo la masa magra. Mifflin y colaboradores (1990) también encontraron que las ecuaciones originales de Harris-Benedict de 1919 sobrestimaban en un 5 % la energía en reposo medida en su muestra.',
    next: { before: 'Para tus necesidades totales del día, usa la ', after: '.' },
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La TMB es la energía que el cuerpo gasta en reposo completo. Esta página muestra tres ecuaciones publicadas para calcularla, para que veas cuánto se diferencian.',
      'Mifflin-St Jeor (Mifflin et al., 1990) se obtuvo de 498 adultos sanos de 19 a 78 años cuya energía en reposo se midió por calorimetría indirecta: 10 × peso (kg) + 6,25 × altura (cm) − 5 × edad (años), y luego +5 en hombres o −161 en mujeres. Es la ecuación que usa la calculadora de TDEE, así que ambas páginas muestran la misma cifra.',
      'La ecuación de Harris-Benedict revisada (Roza y Shizgal, 1984) reajustó las ecuaciones originales de 1919 con 337 personas. Para hombres es 88,362 + 13,397 × peso + 4,799 × altura − 5,677 × edad; para mujeres, 447,593 + 9,247 × peso + 3,098 × altura − 4,330 × edad, con el peso en kg y la altura en cm. Los autores indican que estima el gasto energético en reposo de un sujeto normal con una precisión del 14 %.',
      'Katch-McArdle es 370 + 21,6 × masa magra (kg). La masa magra es tu peso menos el porcentaje de grasa que introduces. No tiene un término para el sexo ni la edad, así que vale lo que valga tu cifra de grasa corporal: una estimación errónea pasa directamente al resultado.',
      'Para leer el resultado: los tres números estiman lo mismo en kcal al día, redondeado a las 10 más cercanas, y no coincidirán exactamente. La TMB no es lo que comes en un día; la energía total diaria incluye además la actividad, que añade la calculadora de TDEE.',
    ],
  },
  limits: {
    title: 'Límites de esta calculadora',
    text: 'Todas las cifras son estimaciones. Las ecuaciones se ajustaron a grupos de adultos, así que la energía en reposo real de una persona puede ser distinta; Roza y Shizgal indican una precisión del 14 % para la suya. Katch-McArdle depende de tu cifra de grasa corporal, que a su vez es una estimación. La herramienta es para adultos; no sirve para niños y adolescentes, embarazadas o mujeres que dan el pecho, ni para personas con una enfermedad. El resultado es información general, no un consejo médico ni un diagnóstico. Consulta con un médico o un dietista-nutricionista antes de cambiar tu forma de comer, sobre todo si estás embarazada, eres menor de 18 años, tienes una enfermedad o has tenido un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué es la TMB?',
      answer:
        'La tasa metabólica basal es la energía que el cuerpo gasta en reposo. Las ecuaciones de esta página la estiman en kcal al día a partir del sexo, la edad, la altura y el peso, o de la masa magra.',
    },
    {
      question: '¿Qué ecuación usa la calculadora de TDEE?',
      answer:
        'Mifflin-St Jeor. La TMB que se muestra aquí para esa ecuación es la cifra de la que parte la calculadora de TDEE antes de aplicar un nivel de actividad.',
    },
    {
      question: '¿Por qué difieren los tres resultados?',
      answer:
        'Cada ecuación se ajustó a personas distintas y usa datos distintos. Mifflin-St Jeor (498 adultos, 1990) y la de Harris-Benedict revisada (337 personas, 1984) usan sexo, edad, altura y peso; Katch-McArdle usa solo la masa magra. Los tres números rara vez coinciden exactamente y ninguno es una medición de tu propio cuerpo.',
    },
    {
      question: '¿Tengo que introducir mi grasa corporal?',
      answer:
        'No. Sin ella obtienes las dos primeras ecuaciones. Con ella la página añade Katch-McArdle, que usa la masa magra, y ese valor vale lo que valga tu estimación de grasa corporal.',
    },
    {
      question: '¿La TMB es la cantidad de calorías que debo comer?',
      answer:
        'No. La TMB es la energía en reposo. La energía total diaria incluye también la actividad, y lo que comes depende de tu situación; la calculadora de TDEE suma un nivel de actividad a la cifra de Mifflin-St Jeor. Esta página da información, no un plan.',
    },
  ],
};
