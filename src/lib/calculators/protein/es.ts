import type { ProteinCopy } from '../types';

export const PROTEIN_ES: ProteinCopy = {
  metaTitle: 'Calculadora de proteínas: cuánta proteína al día | Nutree',
  metaDescription:
    'Calcula tu proteína diaria en g/kg según tu peso y grupo, con una tabla de referencia de 50 a 100 kg para adulto, 65 años o más y entrenamiento.',
  h1: 'Calculadora de proteínas',
  intro:
    'Introduce tu peso y elige tu grupo para ver un rango diario de proteína basado en valores de referencia dietéticos y en un documento de posición científico, con sus fuentes.',
  form: {
    legend: 'Tus datos',
    profile: 'Tu grupo',
    profiles: {
      general: {
        label: 'Adulto que no entrena con regularidad',
        hint: 'El nivel seguro de ingesta para adultos sanos: 0,83 g/kg al día',
      },
      older: {
        label: '65 años o más',
        hint: 'Al menos 1,0–1,2 g/kg al día; al menos 1,2 g/kg si haces ejercicio',
      },
      active: {
        label: 'Entreno para ganar o mantener músculo',
        hint: '1,4–2,0 g/kg al día, según la Sociedad Internacional de Nutrición Deportiva (ISSN)',
      },
    },
    outOfRange: 'La herramienta es para adultos de 35 a 250 kg de peso.',
  },
  result: {
    title: 'Tu estimación',
    perDay: 'Proteína al día',
    grams: (low, high) => (low === high ? `unos ${low} g` : `${low}–${high} g`),
    perKg: 'Por kilogramo de peso',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Por comida',
    perMealValue: (grams) => `unos ${grams} g (0,25 g/kg), o 20–40 g, cada 3–4 horas`,
    note: 'Es una estimación de la proteína total del día procedente de alimentos. Consulta a un médico si tienes una enfermedad renal.',
  },
  how: {
    title: 'Cómo se calcula',
    paragraphs: [
      'La proteína diaria en gramos es tu peso en kilogramos multiplicado por el valor en g/kg del grupo que elijas.',
      'Adultos sanos: 0,83 g/kg al día es el nivel seguro de ingesta del informe de la consulta de expertos FAO/OMS/UNU de 2007, suficiente para el 97,5 % de los adultos sanos. La ingesta dietética recomendada en Estados Unidos es de 0,8 g/kg, cifra que recoge el documento de la ISSN.',
      'Personas de 65 años o más: el grupo PROT-AGE recomienda una media de al menos 1,0–1,2 g/kg al día, y de al menos 1,2 g/kg para quienes hacen ejercicio y están activos.',
      'Entrenamiento para ganar y mantener músculo: la ISSN indica que 1,4–2,0 g/kg al día es suficiente. Por comida, su recomendación general es 0,25 g de proteína de alta calidad por kg de peso, o 20–40 g, idealmente repartidos de forma uniforme cada 3–4 horas a lo largo del día.',
    ],
  },
  limits: {
    title: 'Límites de la herramienta',
    text: 'El resultado es información general, no un consejo médico, y la herramienta no promete ningún resultado de peso ni de músculo. No es para menores de 18 años. Si estás embarazada, en periodo de lactancia, o tienes enfermedad renal, hepática, diabetes o una dieta prescrita, consulta a un médico antes de cambiar tu proteína: el grupo PROT-AGE señala que las personas con enfermedad renal grave que no están en diálisis pueden necesitar limitar la proteína.',
  },
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      question: '¿Cuánta proteína necesito al día?',
      answer:
        'Para adultos sanos, el informe FAO/OMS/UNU da un nivel seguro de ingesta de 0,83 g por kg de peso al día, unos 50 g para una persona de 60 kg. Quienes entrenan, las personas mayores y quienes comen menos calorías pueden necesitar más, como indican las respuestas siguientes.',
    },
    {
      question: '¿Cuánta proteína necesito para ganar músculo?',
      answer:
        'La Sociedad Internacional de Nutrición Deportiva indica que 1,4–2,0 g de proteína por kg al día es suficiente para ganar y mantener músculo en personas que entrenan. Para una persona de 70 kg son unos 98–140 g al día.',
    },
    {
      question: '¿Cuánta proteína necesitan las personas mayores de 65 años?',
      answer:
        'El grupo PROT-AGE recomienda una media de al menos 1,0–1,2 g/kg al día para mantener y recuperar la masa magra y la función, y de al menos 1,2 g/kg para quienes hacen ejercicio y están activos. Las personas con enfermedad renal grave deben consultar a un médico.',
    },
    {
      question: '¿Cómo repartir la proteína entre las comidas?',
      answer:
        'La recomendación general de la ISSN por comida es 0,25 g de proteína de alta calidad por kg de peso, o 20–40 g, idealmente repartidos de forma uniforme cada 3–4 horas. La herramienta lo muestra para el grupo que entrena.',
    },
    {
      question: '¿Es segura una dieta alta en proteínas?',
      answer:
        'La herramienta solo usa las referencias con fuente indicadas arriba y no aconseja comer más. Si tienes enfermedad renal, hepática o diabetes, o estás embarazada o en periodo de lactancia, consulta a un médico antes de aumentar la proteína.',
    },
    {
      question: '¿Cómo repartir un objetivo diario de 100–150 g de proteína entre las comidas?',
      answer:
        'Un objetivo diario de 100–150 g se cubre en varias comidas a lo largo del día. El documento de posición de la ISSN indica, por comida, 0,25 g de proteína de alta calidad por kg de peso, o 20–40 g, idealmente cada 3–4 horas. Es una pauta general de esa fuente, no una prescripción médica.',
    },
  ],
};
