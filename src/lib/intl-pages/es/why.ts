import type { IntlPagesContent } from '../types';

export const why: IntlPagesContent['why'] = {
  title: 'Por qué Nutree ayuda a gente ocupada a dejar el skinny fat',
  description:
    'Por qué la gente ocupada se queda estancada en el skinny fat y cómo Nutree reduce las decisiones diarias de comida con objetivos que se adaptan a lo que comes.',
  copy: {
    badge: 'Deja atrás el skinny fat',
    heroTitle: 'Por qué Nutree encaja con la gente ocupada que quiere dejar atrás el skinny fat',
    heroSubtitle:
      'No te falta disciplina. Te falta espacio en la cabeza. Nutree se encarga de contar, planificar y ajustar, para que comer bien deje de ser un segundo trabajo.',
    dropout: {
      title: 'Personas que habían dejado de registrar sus comidas, mes a mes',
      month: 'Mes {n}',
      caption:
        'Un programa de pérdida de peso de 6 meses con 142 personas que registraban sus comidas a mano en una web. Al llegar al mes 6, cerca de una de cada tres lo había dejado por completo. El estudio no evaluó Nutree.',
      alt: 'Gráfico de barras: el 6 % de los participantes había dejado de registrar en el mes 2, el 13 % en el mes 3, el 22 % en el mes 4, el 31 % en el mes 5 y el 34 % en el mes 6.',
    },
    problem: {
      title: 'El skinny fat no es un defecto de carácter. Es una cabeza llena.',
      p1: 'Tu día ya es una larga cadena de decisiones: qué contestar primero, qué dejar para mañana, qué decir en la reunión, por dónde volver a casa. Cada una te cuesta un poco de atención.',
      p2: 'Por la noche queda poca. Y justo entonces llega la pregunta de comida más difícil del día:',
      quote: '¿Qué ceno hoy para mantener un pequeño déficit, llegar a la proteína y poder entrenar mañana?',
      p3: 'Así que coges lo más fácil y te saltas el gimnasio. La báscula sigue donde estaba, y el espejo también. Una noche así no cambia nada. Meses de noches así son lo que mantiene el skinny fat.',
      chartTitle: 'Atención que queda a lo largo del día',
      chartTimes: ['Mañana', 'Mediodía', 'Noche'],
      chartQuestion: '«¿Qué ceno hoy?»',
      chartNote: 'Ilustración de la idea, no una medición.',
    },
    cost: {
      title: 'Registrar a mano funciona. La mayoría no logra mantenerlo.',
      intro:
        'Apuntar lo que comes es uno de los hábitos más estudiados en el control del peso. El problema es el precio que pagas por ello cada día.',
      stats: [
        { stat: '23 min', label: 'al día dedicados a registrar comidas durante el primer mes de un programa de 6 meses', source: 'harvey' },
        { stat: '34,5 %', label: 'de los participantes había dejado de registrar por completo al llegar al mes 6', source: 'harvey' },
        { stat: 'Más del 50 %', label: 'del peso perdido se recuperó en dos años, según 29 estudios a largo plazo', source: 'hall' },
      ],
      note: 'En ese mismo programa, quienes más peso perdieron registraban unas tres veces al día. Aparecer con frecuencia importó más que registrar a la perfección.',
    },
    friction: {
      title: 'Un contador de calorías te da un segundo trabajo',
      intro:
        'El skinny fat tiene que ver con la composición corporal, no solo con las calorías: suficiente proteína para conservar y ganar músculo, un pequeño déficit para perder grasa y entrenamiento regular. Un contador clásico deja todo el trabajo de cada comida en tus manos.',
      manualLabel: 'Una comida, a la manera de siempre',
      steps: [
        'Pesa 150 g de pechuga de pollo',
        'Escanea el código de barras de la caja de arroz',
        'Busca «aceite de oliva, 1 cucharada»',
        'Corrige el registro a mano si comiste más',
        'Repite de tres a cinco veces al día',
      ],
      nutreeLabel: 'Una comida con Nutree',
      nutreeStep: 'Haz una foto',
      nutreeDetail:
        'Nutree reconoce la comida, estima calorías y macros y actualiza lo que te queda del día. Solo lo corriges cuando se equivoca.',
      outro: 'Menos trabajo por comida significa menos motivos para dejarlo en la segunda semana.',
    },
    formula: {
      title: 'La fórmula es sencilla. Lo difícil es aplicarla cada día.',
      p1: 'Dejar atrás el skinny fat significa hacer una recomposición corporal: perder grasa mientras conservas o ganas músculo. Se apoya en tres cosas que funcionan a la vez.',
      parts: [
        { name: 'Un pequeño déficit calórico', desc: 'Lo bastante para perder grasa, lo bastante pequeño para poder seguir entrenando.' },
        { name: 'Suficiente proteína', desc: 'Para que el peso que pierdes sea grasa y no el músculo que quieres conservar.' },
        { name: 'Entrenamiento de fuerza regular', desc: 'La señal que le dice a tu cuerpo que conserve y construya músculo.' },
      ],
      result: 'Recomposición',
      p2: 'Nada de esto es nuevo. Lo difícil es llevar las tres a la vez, todos los días, sin quemarte. Nutree hace los cálculos y los ajustes; tú comes y entrenas.',
    },
    solution: {
      title: 'Lo que Nutree te quita de encima',
      intro: 'Cuatro cosas que ya no tienes que resolver tú.',
      features: [
        {
          title: 'Fotografía tu comida',
          desc: 'Una foto. Nutree reconoce los ingredientes y estima calorías, proteínas, carbohidratos y grasas. Sin báscula, sin buscar en listas.',
        },
        {
          title: 'Objetivos que se adaptan durante el día',
          desc: '¿Comida ligera al mediodía? Tu objetivo de proteína para la cena sube solo. Ves lo que te queda, no una suma por hacer.',
        },
        {
          title: 'Un presupuesto semanal que se reequilibra',
          desc: '¿Hoy comiste más o menos de lo previsto? Nutree reparte la diferencia entre los días que quedan, para que la semana siga cuadrando.',
        },
        {
          title: 'Saber qué comer a continuación',
          desc: 'Ideas de comidas que encajan con las calorías y la proteína que te quedan, pensadas en torno a la comida que te gusta.',
        },
      ],
    },
    weekly: {
      title: 'Un día pesado no cancela la semana',
      p1: 'Muchos planes fallan por una sola cena. Te pasas, decides que el día está arruinado, luego la semana, luego el plan. Los psicólogos lo llaman el efecto «qué más da».',
      p2: 'Nutree cuenta por semanas. Un miércoles pesado se convierte en objetivos algo más ligeros de jueves a domingo. No hay nada que compensar y nada que empezar de cero.',
      days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
      legendPlan: 'Plan diario',
      legendOver: 'Un día más pesado',
      legendAdjusted: 'Objetivos ajustados',
      note: 'Ilustración de cómo se comporta el presupuesto semanal, no son datos. Nutree mantiene la proteína estable y aplica un límite inferior a las calorías diarias.',
      alt: 'Ilustración: siete barras diarias. El miércoles supera la línea del plan; de jueves a domingo quedan algo por debajo para que el total de la semana no cambie.',
    },
    day: {
      title: 'Un día con Nutree',
      steps: [
        { time: 'Mañana', text: 'Abre Nutree y mira un desayuno que encaja con tu día. Sin buscar, sin adivinar.' },
        { time: 'Mediodía', text: 'Fotografía tu plato. Lo que te queda de proteína y calorías se actualiza al instante.' },
        { time: 'Tarde', text: '¿Te apetece un snack? Mira cuánta proteína te falta y elige entre ideas que encajan.' },
        { time: 'Noche', text: 'Tus objetivos ya tienen en cuenta el día. Las ideas de cena te esperan. Tú comes.' },
      ],
      outro: 'Menos decisiones de comida dejan más atención para lo que solo tú puedes hacer, incluido ir al gimnasio.',
    },
    journey: {
      title: 'Cómo son los tres primeros meses',
      intro: 'La recomposición es lenta y se acumula. Esto es lo que cambia en lo que haces, mes a mes.',
      monthLabel: 'Mes {n}',
      months: [
        { title: 'Registrar se vuelve un reflejo', desc: 'Una foto en cada comida. Te acostumbras a tu objetivo de proteína y a ver lo que te queda del día.' },
        { title: 'Empiezas a pensar en semanas', desc: 'Una cena fuera deja de ser motivo para abandonar. El presupuesto se mueve y sigues adelante.' },
        { title: 'Casi funciona solo', desc: 'Conoces tus comidas habituales y tus puntos débiles. La comida ocupa menos tu cabeza; el entrenamiento, más.' },
      ],
      note: 'Los cuerpos cambian a ritmos distintos y Nutree no promete ningún resultado. Hace más ligera la parte diaria. Es orientación nutricional general, no consejo médico.',
    },
    sources: {
      title: 'Fuentes',
      intro: 'Las cifras de esta página proceden de estos dos artículos.',
      researchLink: 'Cómo calcula Nutree sus objetivos, con la lista completa de fuentes',
    },
    cta: {
      title: 'Deja atrás el skinny fat sin perder la cabeza.',
      subtext: 'Crea un plan de nutrición pensado para ti y recibe una guía más clara en cada comida.',
      fineprint: 'En iOS y Android. Los precios se muestran en la app antes de suscribirte.',
    },
  },
};
