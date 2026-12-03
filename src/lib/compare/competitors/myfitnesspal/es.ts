import type { ComparePageCopy } from '../../types';

export const MYFITNESSPAL_ES: ComparePageCopy = {
  metaTitle: 'Alternativa a MyFitnessPal: así se compara Nutree (2026)',
  metaDescription:
    '¿Buscas una alternativa a MyFitnessPal? Mira cómo se compara Nutree en registro, nutrientes, dispositivos y planes, y en qué es más fuerte MyFitnessPal.',
  h1: 'Alternativa a MyFitnessPal: así se compara Nutree',
  intro:
    '¿Buscas una alternativa a MyFitnessPal o solo quieres ponerla al lado de otra app? Esta página compara MyFitnessPal con Nutree, una app de nutrición con IA, a partir de las páginas de cada una, y dice sin rodeos en qué es más fuerte MyFitnessPal.',
  answer: [
    'Si quieres una sola app para comida, ejercicio, agua y nutrientes más allá de los macros, conectada a tu reloj o a otras apps, MyFitnessPal está pensada para eso y es muy posible que te convenga quedarte.',
    'Si lo que buscas es registrar rápido con una foto, un código de barras o una frase, y un presupuesto calórico semanal que reparta un día de exceso entre los días que quedan, Nutree puede encajarte. Las dos apps registran con foto o con código de barras; la diferencia está en lo que rodea al registro.',
  ],
  competitorPlanCell: 'Tiene un nivel gratuito; planes de pago llamados Premium y Premium Plus',
  competitorPlan:
    'Las páginas de MyFitnessPal describen un nivel gratuito con herramientas básicas y planes de pago llamados Premium y Premium Plus. En esas páginas, el escáner de códigos de barras, el escaneo de comidas y el registro por voz figuran en Premium.',
  strongerIntro:
    'Estos puntos salen de las propias páginas de MyFitnessPal y son fortalezas reales. Que te importen o no depende de lo que quieras controlar.',
  stronger: [
    {
      title: 'Más que comida: ejercicio, pasos y agua',
      text: 'Las fichas de MyFitnessPal en las tiendas describen un registro integrado de entrenamientos y pasos y un control del agua junto al registro de comidas, así que una sola app puede reunir comidas, actividad e hidratación. Sus páginas mencionan además un registro de ayuno y el seguimiento de medicación GLP-1.',
      sourceIds: ['app-store', 'google-play', 'home'],
    },
    {
      title: 'Nutrientes más allá de los macros',
      text: 'Su web dice que controla macros, vitaminas y otros micronutrientes, y su ficha de la App Store habla de objetivos personalizados de proteína, sodio, fibra y más. Si te fijas en algo más que calorías y macros, esa profundidad cuenta.',
      sourceIds: ['home', 'app-store'],
    },
    {
      title: 'Conexión con tus dispositivos y otras apps',
      text: 'Su página de Premium dice que se conecta con Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit, Health Connect, básculas inteligentes y muchos más. Las páginas de Nutree no indican ninguna conexión así.',
      sourceIds: ['premium'],
    },
    {
      title: 'Más formas de registrar y un buscador de alimentos',
      text: 'Además del código de barras y la foto, sus páginas describen el registro por voz, un buscador de alimentos que incluye platos de restaurantes y recetas que guardas tú, y un asistente de IA al que puedes preguntar por tu nutrición.',
      sourceIds: ['home', 'premium', 'app-store'],
    },
    {
      title: 'Más idiomas en la app',
      text: 'Su ficha de la App Store nombra idiomas que Nutree no incluye, como italiano, coreano y portugués. El vietnamita no está entre ellos.',
      sourceIds: ['app-store'],
    },
  ],
  suits: {
    competitor: [
      'quieres una sola app para comida, ejercicio, agua y nutrientes más allá de los macros',
      'usas un reloj, una báscula inteligente u otras apps de fitness y quieres conectarlos',
      'necesitas un idioma que Nutree no incluye',
      'prefieres empezar con las herramientas básicas y pasar a un plan de pago más adelante',
    ],
    nutree: [
      'registras sobre todo con una foto, un código de barras o una frase y corriges el resultado después',
      'quieres un presupuesto semanal que reequilibre los días que quedan tras un día de exceso',
      'quieres objetivos basados en tu cuerpo y tu meta, y sugerencias de comidas con recetas',
      'usas la app en vietnamita, español, francés, alemán, japonés o chino además de inglés',
      'te parece bien una app de pago por suscripción',
    ],
  },
  faq: [
    {
      question: '¿Hay una app como MyFitnessPal que registre con una foto?',
      answer:
        'Sí, más de una. Nutree registra una comida con una foto, un código de barras o una descripción en texto, y la IA separa la comida en ingredientes y macros. MyFitnessPal también tiene un escaneo de comidas con la cámara, que sus páginas sitúan en Premium. La tabla de arriba muestra en qué se diferencia el resto.',
    },
    {
      question: '¿Nutree se conecta con Apple Health o con dispositivos de fitness?',
      answer:
        'Las páginas de Nutree no indican ninguna conexión con Apple Health, Health Connect ni dispositivos de muñeca, así que esta página no puede decir que sí. La página de Premium de MyFitnessPal cita Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit y Health Connect. Si la sincronización con dispositivos te importa, revisa la ficha de la tienda antes de suscribirte.',
    },
    {
      question: '¿En qué se diferencia un presupuesto calórico semanal de un objetivo diario?',
      answer:
        'Un objetivo diario da a cada día su propia cifra. El presupuesto de Nutree es para la semana: las calorías de más o las que no usaste se reparten entre los días que quedan, dentro de unos límites diarios, así que un día de exceso no devuelve el siguiente al plan original. Las páginas de MyFitnessPal no describen un presupuesto semanal que se reequilibre; eso no dice nada más sobre la app que lo que indican sus páginas.',
    },
    {
      question: '¿Qué idiomas admiten las dos apps?',
      answer:
        'Nutree funciona en inglés, vietnamita, español, francés, alemán, japonés y chino simplificado. La ficha de MyFitnessPal en la App Store nombra inglés, español, francés, alemán, japonés y chino, pero no vietnamita, además de otros como italiano, coreano y portugués.',
    },
  ],
  trademark: 'MyFitnessPal es una marca de su titular. Nutree no está afiliada a MyFitnessPal ni cuenta con su respaldo.',
};
