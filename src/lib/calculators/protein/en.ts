import type { ProteinCopy } from '../types';

export const PROTEIN_EN: ProteinCopy = {
  metaTitle: 'Protein calculator: daily protein by body weight | Nutree',
  metaDescription:
    'Protein calculator: enter weight and goal to see a daily protein target in grams, g/kg and g/lb for adults, adults 65+ or training, with sources.',
  h1: 'Protein calculator',
  intro:
    'Enter your weight and choose your group to see a daily protein range based on dietary reference values and a scientific position stand, with sources.',
  form: {
    legend: 'Your details',
    profile: 'Your group',
    profiles: {
      general: {
        label: 'Adult, not training regularly',
        hint: 'The safe level of intake for healthy adults: 0.83 g/kg a day',
      },
      older: {
        label: 'Aged 65 or over',
        hint: 'At least 1.0–1.2 g/kg a day; at least 1.2 g/kg if you exercise',
      },
      active: {
        label: 'Training to build or keep muscle',
        hint: '1.4–2.0 g/kg a day, per the International Society of Sports Nutrition (ISSN)',
      },
    },
    outOfRange: 'The tool is for adults weighing 35–250 kg.',
  },
  result: {
    title: 'Your estimate',
    perDay: 'Protein per day',
    grams: (low, high) => (low === high ? `about ${low} g` : `${low}–${high} g`),
    perKg: 'Per kilogram of body weight',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Per meal',
    perMealValue: (grams) => `about ${grams} g (0.25 g/kg), or 20–40 g, every 3–4 hours`,
    note: 'This is an estimate of total protein for the day from food. Ask a doctor if you have kidney disease.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'Daily protein in grams is your weight in kilograms multiplied by the grams-per-kilogram value for the group you choose.',
      'Healthy adults: 0.83 g/kg a day is the safe level of intake in the 2007 FAO/WHO/UNU expert consultation report, enough for 97.5% of healthy adults. The US recommended dietary allowance is 0.8 g/kg, a figure the ISSN paper restates.',
      'Aged 65 or over: the PROT-AGE Study Group recommends an average of at least 1.0–1.2 g/kg a day, and at least 1.2 g/kg for those who exercise and are otherwise active.',
      'Training to build and keep muscle: the ISSN says 1.4–2.0 g/kg a day is sufficient. For each meal, its general recommendation is 0.25 g of high-quality protein per kg of body weight, or 20–40 g, ideally spread evenly every 3–4 hours across the day.',
      'The grams are easier to place beside a calorie target. The [TDEE calculator](/en/tdee-calculator) estimates maintenance from age, height, weight and activity. For a table by body weight while eating less, see [how much protein per day to lose weight](/en/blog/how-much-protein-per-day-to-lose-weight).',
    ],
  },
  limits: {
    title: 'Limits of the tool',
    text: 'The result is general information, not medical advice, and the tool does not promise any result for weight or muscle. It is not for people under 18. If you are pregnant, breastfeeding, or have kidney disease, liver disease, diabetes or a prescribed diet, ask a doctor before changing your protein: the PROT-AGE group notes that people with severe kidney disease who are not on dialysis may need to limit protein.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How much protein do I need per day?',
      answer:
        'For healthy adults, the FAO/WHO/UNU report gives a safe level of intake of 0.83 g per kg of body weight a day, about 50 g for someone weighing 60 kg. People who train, older adults and people eating fewer calories may need more, as the answers below show.',
    },
    {
      question: 'How much protein do I need to build muscle?',
      answer:
        'The International Society of Sports Nutrition says 1.4–2.0 g of protein per kg a day is sufficient to build and keep muscle in people who train. For someone weighing 70 kg that is about 98–140 g a day.',
    },
    {
      question: 'How much protein do people over 65 need?',
      answer:
        'The PROT-AGE Study Group recommends an average of at least 1.0–1.2 g/kg a day to maintain and regain lean mass and function, and at least 1.2 g/kg for those who exercise and are otherwise active. People with severe kidney disease should ask a doctor.',
    },
    {
      question: 'How should I spread protein across meals?',
      answer:
        'The ISSN general recommendation per meal is 0.25 g of high-quality protein per kg of body weight, or 20–40 g, ideally spread evenly every 3–4 hours. The tool shows this for the training group.',
    },
    {
      question: 'Is a high-protein diet safe?',
      answer:
        'The tool only uses the sourced references above and does not advise eating more. If you have kidney disease, liver disease or diabetes, or you are pregnant or breastfeeding, ask a doctor before raising your protein.',
    },
  ],
};
