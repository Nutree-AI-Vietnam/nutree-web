import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_ES: WaistToHeightCopy = {
  metaTitle: 'Índice cintura-altura: calculadora y bandas de NICE | Nutree',
  metaDescription:
    'Divide tu cintura entre tu altura y mira el índice y su banda según NICE, con cómo medirla y el mensaje de mantenerla bajo la mitad de tu altura.',
  h1: 'Calculadora del índice cintura-altura',
  intro:
    'Introduce tu cintura y tu altura en la misma unidad para obtener tu índice cintura-altura y la banda de NICE en la que cae. El mensaje sencillo de NICE es mantener la cintura por debajo de la mitad de tu altura.',
  form: {
    legend: 'Tus medidas',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Cintura',
    height: 'Altura',
    measureTitle: 'Cómo medir la cintura (NICE)',
    measureSteps: [
      'Localiza la parte inferior de las costillas y la parte superior de las caderas.',
      'Rodea la cintura con una cinta métrica a mitad de camino entre esos dos puntos, justo por encima del ombligo.',
      'Espira con naturalidad antes de tomar la medida.',
      'Mide la cintura y la altura en las mismas unidades, ambas en centímetros o ambas en pulgadas.',
    ],
    outOfRange: 'La herramienta es para adultos con una cintura de 40–250 cm (16–98 in) y una altura de 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Tu resultado',
    ratio: 'Índice cintura-altura',
    band: 'Banda de NICE',
    bands: {
      below: { label: 'Por debajo de 0,4', text: 'NICE no da ninguna banda para índices inferiores a 0,4.' },
      healthy: {
        label: 'Adiposidad central saludable (0,4 a 0,49)',
        text: 'NICE describe esta banda como indicativa de que no hay un mayor riesgo para la salud.',
      },
      increased: {
        label: 'Adiposidad central aumentada (0,5 a 0,59)',
        text: 'NICE describe esta banda como indicativa de un mayor riesgo para la salud.',
      },
      high: {
        label: 'Adiposidad central alta (0,6 o más)',
        text: 'NICE describe esta banda como indicativa de un riesgo para la salud aún mayor.',
      },
    },
    message: 'El mensaje de NICE: procura mantener la cintura por debajo de la mitad de tu altura, es decir, un índice inferior a 0,5.',
    halfHeight: (value, unit) => `La mitad de tu altura es ${value} ${unit}.`,
    appliesTo:
      'NICE indica que estas bandas pueden usarse en personas con un IMC inferior a 35, de ambos sexos y de todas las etnias, incluidos adultos con mucha masa muscular. Esta herramienta es para adultos y no conoce tu IMC.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'El índice cintura-altura es el perímetro de la cintura dividido entre la altura, ambos en la misma unidad. Por ejemplo, 96,5 cm ÷ 170 cm = 0,57 y 38 in ÷ 67 in = 0,57; NICE da ambos como ejemplos. La herramienta redondea el índice a dos decimales, como esos ejemplos.',
      'La guía NG246 de NICE (Gestión del sobrepeso y la obesidad, 2025) clasifica la adiposidad central según este índice. De 0,4 a 0,49 es adiposidad central saludable, lo que indica que no hay un mayor riesgo para la salud. De 0,5 a 0,59 es adiposidad central aumentada, lo que indica un mayor riesgo para la salud. De 0,6 o más es adiposidad central alta, lo que indica un riesgo aún mayor. NICE no da ninguna banda por debajo de 0,4. Entre los riesgos que menciona están la diabetes de tipo 2, la hipertensión y las enfermedades cardiovasculares.',
      'NICE indica que estas bandas pueden usarse en personas con un IMC inferior a 35 de ambos sexos y de todas las etnias, incluidos adultos con mucha masa muscular. Aconseja usar el índice junto con el IMC en adultos con un IMC inferior a 35, porque las personas con un IMC superior a 35 casi siempre tienen un índice alto.',
      'El mensaje sencillo de NICE es procurar mantener la cintura por debajo de la mitad de la altura, es decir, un índice inferior a 0,5. NICE también anima a los adultos con un IMC inferior a 35 a medir su propio índice y a pedir consejo a un profesional sanitario si la medida indica un mayor riesgo para la salud.',
      'Para medir la cintura, NICE indica localizar la parte inferior de las costillas y la parte superior de las caderas, rodear la cintura con una cinta métrica a mitad de camino entre ambas (justo por encima del ombligo) y espirar con naturalidad antes de tomar la medida.',
    ],
  },
  limits: {
    title: 'Límites de esta calculadora',
    text: 'El índice sale de dos medidas y describe cómo está la cintura en relación con la altura. Mide la adiposidad central, no la forma física ni la salud en general, y no dice nada de una persona más allá de ese número. Las bandas de NICE son para adultos, y la herramienta no conoce tu edad ni tu IMC, así que comprueba si se aplican a ti. El resultado es información general, no un consejo médico ni un diagnóstico. Consulta con un médico u otro profesional de la salud sobre tus medidas, sobre todo si estás embarazada, tienes menos de 18 años, una enfermedad o antecedentes de un trastorno de la conducta alimentaria.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuál es un índice cintura-altura saludable?',
      answer:
        'NICE llama adiposidad central saludable a un índice de 0,4 a 0,49, lo que indica que no hay un mayor riesgo para la salud. Su mensaje sencillo es mantener la cintura por debajo de la mitad de la altura, es decir, un índice inferior a 0,5.',
    },
    {
      question: '¿Se aplican las mismas bandas a hombres y mujeres y a todas las etnias?',
      answer:
        'NICE indica que las clasificaciones pueden usarse en personas con un IMC inferior a 35 de ambos sexos y de todas las etnias, incluidos adultos con mucha masa muscular. Su comité halló que los puntos de corte de los estudios individuales rondaban en general 0,5 para todas las etnias y ambos sexos.',
    },
    {
      question: '¿Por qué se usa el índice junto con el IMC?',
      answer:
        'El comité de NICE señaló que el IMC no es una medida directa de la adiposidad central y que el índice cintura-altura da una estimación más fiel, porque usa el perímetro de la cintura. NICE aconseja usar ambos en adultos con un IMC inferior a 35.',
    },
    {
      question: '¿Qué significa un índice de 0,5 o más?',
      answer:
        'NICE describe de 0,5 a 0,59 como indicativo de un mayor riesgo para la salud y 0,6 o más como un riesgo aún mayor, y anima a las personas con un IMC inferior a 35 a pedir consejo a un profesional sanitario si su medida indica un mayor riesgo. La herramienta no puede decir qué significa un índice para ti; un médico sí.',
    },
    {
      question: '¿Dónde exactamente me mido la cintura?',
      answer:
        'El método de NICE: localiza la parte inferior de las costillas y la parte superior de las caderas, rodea la cintura con una cinta métrica a mitad de camino entre esos puntos, justo por encima del ombligo, y espira con naturalidad antes de leer la cinta. Mide la altura en las mismas unidades.',
    },
  ],
};
