import type { SleepCopy } from './types';

export const SLEEP_ES: SleepCopy = {
  metaTitle: 'Calculadora de sueño: hora de dormir y despertar | Nutree',
  metaDescription:
    'Calculadora de sueño: si te acuestas a las 10, 11 o ahora, calcula a qué hora despertar en ciclos de 90 min (7, 7,5, 8 o 9 h) o cuántas horas duermes por edad.',
  h1: 'Calculadora de sueño',
  intro:
    'Elige un grupo de edad, introduce la hora a la que necesitas despertar o a la que piensas acostarte y añade los minutos que tardas en dormirte, para ver horas que encajan con la cantidad de sueño recomendada, con las fuentes y los límites.',
  form: {
    legend: 'Tus datos',
    ageGroup: 'Grupo de edad',
    ageGroups: {
      child: { label: 'Niño, de 6 a 12 años', hint: 'AASM: de 9 a 12 horas de sueño' },
      teen: { label: 'Adolescente, de 13 a 17 años', hint: 'AASM: de 8 a 10 horas de sueño' },
      adult: { label: 'Adulto, de 18 años en adelante', hint: 'AASM y Sleep Research Society: 7 o más horas de sueño' },
    },
    modeLegend: 'Conozco mi',
    modeWake: 'Hora de despertar',
    modeBed: 'Hora de acostarme',
    wakeTime: 'Hora de despertar',
    bedTime: 'Hora de acostarme',
    latency: 'Minutos para dormirme',
    latencyHint: 'Un valor inicial de 15 para que lo cambies; no es un promedio.',
    outOfRange: 'Introduce una hora y un número entero de minutos para dormirte, de 0 a 120.',
  },
  result: {
    title: 'Tu resultado',
    bedtimes: 'Acuéstate a las',
    wakeTimes: 'Despierta a las',
    recommended: {
      child: 'La AASM recomienda de 9 a 12 horas de sueño cada 24 horas para niños de 6 a 12 años, de forma habitual.',
      teen: 'La AASM recomienda de 8 a 10 horas de sueño cada 24 horas para adolescentes de 13 a 17 años, de forma habitual.',
      adult: 'La AASM y la Sleep Research Society recomiendan 7 o más horas de sueño por noche para adultos, de forma habitual.',
    },
    duration: (hours) => `${hours} horas de sueño`,
    cyclesTitle: 'En ciclos de 90 minutos',
    cyclesNote:
      'Un ciclo de sueño vuelve a empezar cada 80 a 100 minutos, así que 90 minutos es una cifra redondeada, y los ciclos varían entre personas y a lo largo de la noche. La duración recomendada de arriba es la parte con respaldo científico; los ciclos son solo otra forma de leer las mismas horas.',
    cycle: (count, hours, minutes) => `${count} ciclos, ${minutes === '0' ? `${hours} h` : `${hours} h ${minutes} min`}`,
    evidenceNote:
      'Las horas suponen que te duermes tras los minutos que introdujiste y que luego duermes seguido. Encajan con la duración recomendada; no prometen cómo te sentirás.',
    hour12: false,
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La página calcula hacia atrás o hacia delante a partir de una hora. Si introduces la hora de despertar, resta la duración del sueño y los minutos que tardas en dormirte para dar una hora de acostarse. Si introduces la hora de acostarte, suma los minutos para dormirte y la duración del sueño para dar una hora de despertar. Las horas pasan de medianoche: despertar a las 07:00 con 8 horas de sueño y 15 minutos para dormirse da las 22:45 de la noche anterior.',
      'Las duraciones salen de dos declaraciones de consenso de la American Academy of Sleep Medicine (AASM). Para adultos, la AASM y la Sleep Research Society recomiendan 7 o más horas por noche de forma habitual, y añaden que más de 9 horas puede ser adecuado en adultos jóvenes, en personas que recuperan deuda de sueño y en personas con enfermedades. Para niños de 6 a 12 años la AASM recomienda de 9 a 12 horas cada 24 horas, y para adolescentes de 13 a 17 años, de 8 a 10 horas. La página muestra horas enteras dentro de esos rangos; para adultos, 7, 8 y 9 horas.',
      'Para adultos la página muestra además las horas como múltiplos de 90 minutos. El NHLBI indica que un ciclo de sueño vuelve a empezar cada 80 a 100 minutos y que suele haber de cuatro a seis ciclos por noche, así que 90 minutos es una cifra redondeada; cinco ciclos son 7 horas y 30 minutos y seis son 9 horas. La mezcla de fases del sueño también cambia a lo largo de la noche, y la duración recomendada es la parte con respaldo científico, así que los ciclos son solo otra forma de leer las mismas horas. No se muestran para niños y adolescentes, porque el NHLBI señala que los patrones de sueño cambian con la edad.',
      'Las declaraciones de la AASM para menores de 6 años cuentan las siestas dentro de las 24 horas, así que a partir de ellas no se puede calcular una hora de acostarse solo para la noche, y esas edades no se incluyen.',
      'La diferencia entre dos horas se cuenta también si cruza la medianoche. De las 22:00 (las 10 de la noche) a las 05:00 (las 5 de la mañana) hay 7 horas. De las 22:00 a las 06:00, de las 00:00 (medianoche, las 12 de la noche) a las 08:00 y de las 23:00 (las 11 de la noche) a las 07:00 hay 8 horas. Esa resta es el tiempo entre las dos horas del reloj. La calculadora hace otra cuenta: parte de la hora de acostarte o de la hora de despertar y suma, aparte, los minutos que tardas en dormirte.',
      'Si quieres estimar la comida del día con otras herramientas, abre la [calculadora de proteínas](/es/protein-calculator) o la [calculadora de TDEE](/es/tdee-calculator). Para el gasto de una sesión de movimiento está la [calculadora de calorías quemadas](/es/calories-burned-calculator), para el agua del día la [calculadora de ingesta de agua](/es/water-intake-calculator), y para repartir las calorías en proteínas, carbohidratos y grasas la [calculadora de macros](/es/macro-calculator).',
    ],
  },
  limits: {
    title: 'Límites de la calculadora',
    text: 'Las duraciones recomendadas son cantidades de sueño para grupos de personas, no una promesa de cómo te sentirás ni de lo bien que dormirás, y la necesidad individual de sueño varía por factores genéticos, de comportamiento, médicos y ambientales, como señala la declaración de la AASM. La herramienta supone que te duermes tras los minutos que introduces y que duermes seguido; las noches reales son menos regulares. Las horas son información general, no un consejo médico, y la herramienta no diagnostica ni trata ningún problema de sueño. Si tienes problemas de sueño persistentes, habla con un médico. Consulta también con un médico si estás embarazada, eres menor de 18 años o tienes una enfermedad y no sabes cuánto sueño te conviene.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuántas horas de sueño necesito?',
      answer:
        'La AASM y la Sleep Research Society recomiendan 7 o más horas por noche para adultos, de forma habitual. La AASM recomienda de 9 a 12 horas para niños de 6 a 12 años y de 8 a 10 horas para adolescentes de 13 a 17 años. La necesidad individual varía, así que son recomendaciones para grupos, no una cifra que valga para todas las personas.',
    },
    {
      question: 'Si despierto a las 06:30, ¿a qué hora debo acostarme?',
      answer:
        'Si tardas 15 minutos en dormirte, 7 horas de sueño significan estar en la cama a las 23:15, 8 horas a las 22:15 y 9 horas a las 21:15. Introduce arriba tu propia hora de despertar y tus minutos para dormirte para ver tus horas.',
    },
    {
      question: '¿Un ciclo de sueño dura de verdad 90 minutos?',
      answer:
        'Más o menos. El NHLBI indica que un ciclo vuelve a empezar cada 80 a 100 minutos, con normalmente de cuatro a seis ciclos por noche, y que el sueño profundo es más frecuente al principio de la noche y el sueño REM más tarde. Así que 90 minutos es una cifra redondeada, y contar ciclos no sustituye a la duración recomendada.',
    },
    {
      question: '¿Por qué no hay horas para bebés y niños pequeños?',
      answer:
        'Las recomendaciones de la AASM para menores de 6 años se dan por cada 24 horas incluyendo siestas, así que no se convierten en una sola hora de acostarse para la noche. Para lactantes menores de 4 meses la AASM no dio ninguna recomendación, por la gran variación normal y la escasa evidencia.',
    },
    {
      question: '¿Puede esta herramienta ayudar con el insomnio o el mal sueño?',
      answer:
        'No. Solo hace cálculos con la duración recomendada y las horas que introduces, y no diagnostica ni trata nada. Si tienes problemas de sueño persistentes, habla con un médico.',
    },
    {
      question: 'Si me duermo a las 22:00 y me despierto a las 05:00, ¿cuántas horas duermo?',
      answer:
        'Son 7 horas. Las 22:00 son las 10 de la noche y las 05:00 son las 5 de la mañana: 2 horas hasta medianoche y 5 después. Es el tiempo entre las dos horas si duermes seguido. La calculadora puede partir de la hora de acostarte o de la de despertar, y trata aparte los minutos para dormirte.',
    },
    {
      question: 'Si me duermo a las 22:00 y me despierto a las 06:00, ¿cuántas horas duermo?',
      answer:
        'Son 8 horas: 2 hasta medianoche y 6 después. Para un adulto, 8 horas está entre las duraciones que la página muestra (7, 8 o 9), dentro de las 7 o más horas por noche que la AASM y la Sleep Research Society recomiendan de forma habitual.',
    },
    {
      question: 'Si me dormí a las 00:00 y me despierto a las 08:00, ¿cuántas horas dormí?',
      answer:
        'Son 8 horas. Las 00:00 son medianoche (las 12 de la noche) y las 08:00 son las 8 de la mañana, así que no hace falta cruzar otro día: de las 00:00 a las 08:00 van 8 horas. Si en la calculadora pones la hora de acostarte a las 00:00, 0 minutos para dormirte y 8 horas de sueño, el despertar cae a las 08:00.',
    },
    {
      question: 'Si me duermo a las 23:00 y me despierto a las 07:00, ¿cuántas horas duermo?',
      answer:
        'Son 8 horas: 1 hora de las 23:00 a medianoche y 7 horas hasta las 07:00. Las 23:00 son las 11 de la noche.',
    },
    {
      question: '¿A qué hora debo despertar si me duermo a las 23:00?',
      answer:
        'Si ya estás dormido a las 23:00 (las 11 de la noche), 7 horas de sueño terminan a las 06:00, 8 horas a las 07:00 y 9 horas a las 08:00. La AASM y la Sleep Research Society recomiendan 7 o más horas por noche para adultos, de forma habitual, y señalan que más de 9 horas puede ser adecuado en adultos jóvenes, en personas que recuperan deuda de sueño y en personas con enfermedades. En ciclos de 90 minutos (el punto medio de los 80 a 100 minutos que indica el NHLBI, no una duración fija de cada noche), cinco ciclos son 7 h 30 min y terminan a las 06:30, y seis ciclos son 9 horas y terminan a las 08:00. La calculadora no parte del momento en que te duermes: parte de la hora de acostarte o de la hora de despertar y suma los minutos que tardas en dormirte. Con el valor inicial de 15 minutos, que puedes cambiar y que no es un promedio, acostarte a las 23:00 da despertares a las 06:15, 07:15 y 08:15 para 7, 8 y 9 horas, y a las 06:45 y 08:15 para cinco y seis ciclos.',
    },
    {
      question: 'Si me acuesto ahora, ¿a qué hora debo despertarme?',
      answer:
        'Suma 15 minutos para dormirte (el valor inicial de la calculadora, que puedes cambiar y que no es un promedio) y después 7 horas, 7 h 30 (5 ciclos de 90 minutos), 8 horas o 9 horas (6 ciclos). Ejemplo: si ahora son las 22:00 y te acuestas en este momento, despertarías a las 05:15, 05:45, 06:15 o 07:15. Si tu hora actual es otra, o tardas 0 minutos u otro número, introdúcela en la calculadora de arriba. Las horas son un cálculo, no una promesa de cómo te sentirás.',
    },
    {
      question: 'Si me duermo a las 10 de la noche (22:00), ¿a qué hora debo despertar?',
      answer:
        'Si ya estás dormido a las 22:00 (las 10 de la noche), 7 horas terminan a las 05:00, 5 ciclos (7 h 30) a las 05:30, 8 horas a las 06:00 y 6 ciclos (9 horas) a las 07:00. Si te acuestas a las 22:00 y tardas 15 minutos en dormirte, los despertares pasan a las 05:15, 05:45, 06:15 y 07:15. La calculadora parte de la hora de acostarte y suma los minutos para dormirte. Esas horas con 15 minutos también están en la tabla de horarios rápidos.',
    },
    {
      question: 'Si me duermo a las 11 y me levanto a las 6, ¿cuántas horas duermo?',
      answer:
        'Son 7 horas: 1 hora de las 23:00 (las 11 de la noche) a medianoche y 6 horas hasta las 06:00 (las 6 de la mañana). Para un adulto, 7 horas alcanza el mínimo de 7 o más horas por noche que la AASM y la Sleep Research Society recomiendan de forma habitual. Esa resta es el tiempo entre las dos horas del reloj; la calculadora trata aparte los minutos para dormirte.',
    },
    {
      question: 'Si me duermo a las 12 (00:00) y me levanto a las 6 o a las 7, ¿cuántas horas duermo?',
      answer:
        'De las 00:00 (las 12 de la noche) a las 06:00 hay 6 horas, por debajo del mínimo de 7 o más horas por noche que la AASM y la Sleep Research Society recomiendan para adultos de forma habitual. De las 00:00 a las 07:00 hay 7 horas, justo en ese mínimo. Esa resta es el tiempo entre las dos horas del reloj.',
    },
    {
      question: '¿A qué hora debo acostarme si me levanto a las 5, a las 6 o a las 7?',
      answer:
        'Con 15 minutos para dormirte (valor inicial, no un promedio): si te levantas a las 05:00, acuéstate a las 21:45 para 7 horas, 21:15 para 5 ciclos (7 h 30), 20:45 para 8 horas o 19:45 para 6 ciclos (9 horas). Si te levantas a las 06:00: 22:45, 22:15, 21:45 o 20:45. Si te levantas a las 07:00: 23:45, 23:15, 22:45 o 21:45. Las mismas horas están en la tabla de horarios rápidos. Si tu hora o tus minutos son otros, usa la calculadora de arriba.',
    },
  ],
};
