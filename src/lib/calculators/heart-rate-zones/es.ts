import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_ES: HeartRateZonesCopy = {
  metaTitle: 'Calculadora de zonas cardíacas: rangos por edad | Nutree',
  metaDescription:
    'Estima la frecuencia cardíaca máxima con 220 − edad y con Tanaka, y los rangos objetivo moderado y vigoroso de la American Heart Association, con fuentes.',
  h1: 'Calculadora de zonas cardíacas',
  intro:
    'Introduce tu edad y, si la conoces, tu frecuencia cardíaca en reposo para ver dos estimaciones de tu frecuencia cardíaca máxima y los rangos objetivo moderado y vigoroso que resultan, con las fórmulas y sus límites.',
  form: {
    legend: 'Tus datos',
    age: 'Edad (años)',
    resting: 'Frecuencia cardíaca en reposo, opcional (lpm)',
    restingHint: 'Cuéntala con calma, sentado o tumbado. Déjala vacía para omitir la versión con reserva cardíaca.',
    outOfRange: 'La herramienta es para adultos de 18 a 80 años.',
    restingRejected: 'La frecuencia en reposo debe ser un número entero de 30 a 120 lpm, así que no se muestra la versión con reserva cardíaca.',
  },
  result: {
    title: 'Tu resultado',
    maxTitle: 'Frecuencia cardíaca máxima estimada',
    byAge: '220 − edad',
    tanaka: 'Tanaka: 208 − 0,7 × edad',
    bpm: 'lpm',
    rangesTitle: 'Rangos objetivo como porcentaje del máximo',
    moderate: 'Intensidad moderada, 50–70 %',
    vigorous: 'Intensidad vigorosa, 70–85 %',
    reserveTitle: 'Con reserva de frecuencia cardíaca (método de Karvonen)',
    reserveHint:
      'Introduce una frecuencia en reposo para ver los mismos dos rangos calculados con tu reserva de frecuencia cardíaca, que es el máximo menos la frecuencia en reposo.',
    spread:
      'Son promedios de grupos de personas. Tu propio máximo puede estar bastante lejos de cualquiera de las dos fórmulas, así que toma las cifras como una guía aproximada, no como un límite ni como un objetivo exacto.',
    medication:
      'Si tomas medicación para el corazón, como un betabloqueante, o tienes una cardiopatía, tu frecuencia cardíaca responde de otra manera y estos rangos pueden no valer para ti. Pregunta a tu médico qué frecuencia cardíaca te conviene.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La frecuencia cardíaca máxima se estima de dos maneras. La American Heart Association da 220 menos tu edad. Tanaka, Monahan y Seals (2001) reunieron 351 estudios con 18.712 personas, obtuvieron 208 − 0,7 × edad y lo comprobaron en 514 adultos sanos. Las dos coinciden a los 40 años; la cifra de Tanaka es algo menor en adultos jóvenes y mayor en los mayores, y sus autores concluyeron que 220 − edad subestima el máximo en las personas mayores.',
      'La American Heart Association describe la actividad de intensidad moderada como alrededor del 50–70 % de la frecuencia cardíaca máxima y la vigorosa como alrededor del 70–85 %. La herramienta multiplica cada máximo por esos porcentajes y redondea al latido entero. Con 220 − edad reproduce la tabla de la propia asociación: a los 30 años, por ejemplo, el 50–85 % es 95–162 lpm.',
      'Si introduces una frecuencia en reposo, la herramienta muestra también la versión con reserva de frecuencia cardíaca, conocida como método de Karvonen. La reserva es el máximo menos la frecuencia en reposo, y el objetivo es la reserva por el porcentaje más la frecuencia en reposo. Como arranca de tu frecuencia en reposo, una frecuencia más baja da objetivos más bajos con el mismo porcentaje.',
      'Esta página aplica los mismos 50–70 % y 70–85 % a la reserva. Otras guías usan porcentajes distintos para la reserva (se cita al American College of Sports Medicine como el que considera moderado el 40–59 % de la reserva), así que las dos tablas no son intercambiables y se muestran por separado. Los rangos moderado y vigoroso se encuentran en el 70 %.',
    ],
  },
  limits: {
    title: 'Límites de la calculadora',
    text: 'Ambas fórmulas describen promedios de grupos de personas y la frecuencia cardíaca máxima individual varía mucho: un artículo de 2025 indica que 220 − edad puede desviarse entre 7 y 20 latidos. La herramienta es para adultos sanos de 18 a 80 años; no sirve para niños y adolescentes ni para embarazadas. Algunos fármacos y medicamentos afectan a la frecuencia cardíaca y pueden bajar el máximo, y una cardiopatía cambia lo que es adecuado, así que quien tome medicación para el corazón, como un betabloqueante, o tenga una cardiopatía debe preguntar a un médico a qué frecuencia cardíaca apuntar. El resultado es información general, no un consejo médico, un diagnóstico ni un plan de entrenamiento. Consulta con un médico antes de empezar o aumentar el ejercicio, sobre todo si estás embarazada, eres menor de 18 años, tienes una enfermedad o una cardiopatía.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Qué fórmula de frecuencia cardíaca máxima debo usar?',
      answer:
        'Ninguna es exacta. 220 − edad es la que usa la American Heart Association para sus rangos objetivo. La ecuación de Tanaka sale de 351 estudios y de una comprobación de laboratorio en 514 adultos sanos. La página muestra las dos para que veas cuánto se separan; cada una es solo una estimación de un valor que cambia de una persona a otra.',
    },
    {
      question: '¿Qué diferencia hay entre las dos tablas?',
      answer:
        'La primera aplica los porcentajes a tu máximo estimado. La segunda, el método de la reserva de frecuencia cardíaca (Karvonen), los aplica a la diferencia entre tu máximo y tu frecuencia en reposo y después suma de nuevo la frecuencia en reposo. Usa un dato que mediste tú, pero el máximo que lleva dentro sigue siendo una estimación.',
    },
    {
      question: '¿Por qué la página no muestra cinco zonas ni una «zona quemagrasa»?',
      answer:
        'La página solo muestra lo que afirma una fuente que hemos abierto. La American Heart Association describe dos intensidades, moderada y vigorosa, con porcentajes del máximo. Los gráficos de cinco zonas y las etiquetas de «zona quemagrasa» son comunes, pero no hemos encontrado una fuente autorizada que fije una lista única de límites para ellos, así que la página no los presenta como establecidos.',
    },
    {
      question: '¿Puedo valorar la intensidad sin medir la frecuencia cardíaca?',
      answer:
        'Sí. Los CDC describen la actividad de intensidad moderada como un nivel en el que puedes hablar pero no cantar, y como un 5 o un 6 en una escala de 0 a 10. La frecuencia cardíaca es una forma de valorar el esfuerzo, no la única, y sirve menos si un medicamento cambia tu frecuencia cardíaca.',
    },
    {
      question: 'Tomo un betabloqueante o tengo una cardiopatía. ¿Puedo usar estos rangos?',
      answer:
        'No por tu cuenta. La American Heart Association indica que algunos fármacos y medicamentos afectan a la frecuencia cardíaca, por lo que tu frecuencia máxima y tu zona objetivo pueden ser más bajas, y aconseja preguntar a tu profesional sanitario qué frecuencia cardíaca debes tener si tienes una cardiopatía o tomas medicación.',
    },
  ],
};
