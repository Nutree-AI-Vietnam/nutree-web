import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_ES: CaloriesBurnedCopy = {
  metaTitle: 'Calculadora de calorías quemadas: por actividad | Nutree',
  metaDescription:
    'Estima las calorías quemadas al caminar, correr, pedalear o nadar según tu peso y los minutos, con valores MET del Compendium of Physical Activities.',
  h1: 'Calculadora de calorías quemadas',
  intro:
    'Introduce tu peso, elige una actividad y los minutos para ver las calorías de la sesión y de una hora, calculadas con el valor MET de la actividad en el Compendium of Physical Activities.',
  form: {
    legend: 'Tus datos',
    activity: 'Actividad',
    minutes: 'Minutos',
    outOfRange: 'La herramienta acepta un peso de 35 a 250 kg (77–551 lb) y de 1 a 600 minutos.',
  },
  activities: {
    'walking-moderate': 'Caminar a ritmo moderado, 4,5–5,5 km/h (2,8–3,4 mph)',
    'walking-brisk': 'Caminar a paso rápido, 5,6–6,3 km/h (3,5–3,9 mph)',
    'walking-very-brisk': 'Caminar muy rápido, 6,4–7,1 km/h (4,0–4,4 mph)',
    hiking: 'Senderismo a campo traviesa',
    stairs: 'Subir escaleras',
    'running-easy': 'Correr, 8,0–8,4 km/h (5,0–5,2 mph)',
    'running-moderate': 'Correr, 9,7–10,1 km/h (6,0–6,3 mph)',
    'running-fast': 'Correr, 10,8 km/h (6,7 mph)',
    'cycling-leisure': 'Ciclismo de paseo, menos de 16 km/h (10 mph)',
    'cycling-moderate': 'Ciclismo, 19–22 km/h (12–13,9 mph), esfuerzo moderado',
    'swimming-easy': 'Nadar largos a crol, lento, recreativo',
    'swimming-fast': 'Nadar a crol, velocidad media, esfuerzo intenso',
    strength: 'Entrenamiento de fuerza, varios ejercicios, 8–15 repeticiones',
    yoga: 'Yoga hatha',
    housework: 'Tareas del hogar, limpieza general',
    dancing: 'Baile de salón recreativo (vals, foxtrot, swing)',
  },
  result: {
    title: 'Tu resultado',
    session: 'Calorías de esta sesión',
    perHour: 'Calorías de una hora',
    kcal: 'kcal',
    metLine: (met, code) => `Valor MET ${met}, código del Compendium ${code}`,
    restNote: 'La cifra incluye las calorías que tu cuerpo habría gastado en reposo de todos modos durante ese tiempo.',
    averageNote: 'Los valores MET describen a un adulto medio, así que tu cifra puede ser mayor o menor.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La calculadora usa el método MET: calorías = MET × peso corporal en kilogramos × tiempo en horas. Un MET es un múltiplo del gasto de energía en reposo, y el sitio web del Compendium da la equivalencia 1 MET = 1 kcal por kg por hora. Su fórmula por minuto (MET × 3,5 × peso ÷ 200) da un resultado un 5 % mayor; esta página usa la cifra redonda de 1.',
      'El valor MET y el código de cada actividad proceden del 2024 Adult Compendium of Physical Activities, una actualización del Compendium de 2011 (Ainsworth y colegas), que se creó para que los resultados de distintos estudios fueran comparables y se usa para cuantificar el coste energético de la actividad física en adultos. Por ejemplo, caminar en llano a 3,5–3,9 mph es el código 17200 con un valor MET de 4,8; con 70 kg durante 30 minutos son 4,8 × 70 × 0,5 = 168 kcal.',
      'Para leer el resultado: la primera cifra es la de tu sesión y la segunda muestra cuánto serían una hora completa de la misma actividad con tu peso. El valor MET corresponde a la actividad tal como la describe el Compendium, de modo que otro ritmo u otro esfuerzo da otra cifra. Las velocidades de caminar y correr son sobre terreno llano y firme.',
      'La cifra cuenta toda la energía gastada durante la actividad, incluidas las calorías que el cuerpo habría usado en reposo de todos modos en ese tiempo. No es la energía extra que añade la actividad.',
    ],
  },
  limits: {
    title: 'Límites de la calculadora',
    text: 'Los valores del Compendium describen a un adulto medio de 19 a 59 años que hace la actividad, y el Compendium no los corrige por edad, masa corporal ni sexo; su sitio web indica que los valores MET estándar suelen subestimar el gasto de energía medido, y más en personas mayores o con mayor masa corporal. El esfuerzo real también varía con la velocidad, la pendiente, la técnica y la forma física, mientras que la tabla da un solo valor por actividad descrita, así que toma el resultado como una estimación. La herramienta es para adultos; no sirve para niños y adolescentes ni para embarazadas. El resultado es información general, no un consejo médico, un diagnóstico ni un plan de peso o de dieta. Consulta con un médico antes de empezar o aumentar el ejercicio, sobre todo si estás embarazada, eres menor de 18 años, tienes una enfermedad o una cardiopatía.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuántas calorías se queman en una caminata de 30 minutos?',
      answer:
        'Depende de tu peso y del ritmo. Con 70 kg, caminar a paso rápido a 3,5–3,9 mph (MET 4,8) son 4,8 × 70 × 0,5 = 168 kcal en 30 minutos; con el mismo peso, un ritmo moderado de 2,8–3,4 mph (MET 3,8) son 133 kcal.',
    },
    {
      question: '¿Qué es un MET?',
      answer:
        'Un MET es un equivalente metabólico, un múltiplo del gasto de energía en reposo. El sitio web del Compendium lo define como 3,5 ml de oxígeno por kg por minuto y convierte 1 MET en aproximadamente 1 kcal por kg por hora, de modo que una actividad con un valor MET de 6 se cuenta como un gasto seis veces mayor que el del reposo.',
    },
    {
      question: '¿El resultado incluye las calorías que quemaría en reposo de todos modos?',
      answer:
        'Sí. MET × peso × tiempo cuenta toda la energía gastada durante la actividad, incluido lo que el cuerpo habría usado en reposo en el mismo tiempo. Esta herramienta no resta la parte de reposo para mostrar solo la energía extra de la actividad.',
    },
    {
      question: '¿Por qué mi cifra real puede ser distinta del resultado?',
      answer:
        'El Compendium da un solo valor MET por cada actividad descrita, pero el gasto real también depende de la velocidad, la pendiente, la técnica, la forma física, la edad y el sexo. El sitio web del Compendium indica que los valores MET estándar suelen subestimar el gasto de energía medido, así que toma el resultado como una estimación.',
    },
    {
      question: '¿Por qué solo aparecen estas actividades?',
      answer:
        'La página incluye dieciséis actividades habituales, cada una tomada de una fila del 2024 Adult Compendium, con su código en el resultado. Una actividad solo aparece si su valor se pudo leer en la tabla.',
    },
  ],
};
