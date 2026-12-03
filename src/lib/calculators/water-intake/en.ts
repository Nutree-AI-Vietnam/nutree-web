import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_EN: WaterIntakeCopy = {
  metaTitle: 'Water intake calculator: EFSA and US values | Nutree',
  metaDescription:
    'See the adequate total water intake a day from EFSA and the US National Academies side by side, by sex, pregnancy or breastfeeding, in litres and glasses.',
  h1: 'Water intake calculator',
  intro:
    'Pick your group to see the adequate intake of total water a day from two published references side by side: EFSA in Europe and the National Academies in the United States.',
  form: {
    legend: 'Your details',
    group: 'Group',
    groups: { woman: 'Woman', man: 'Man', pregnant: 'Pregnant woman', breastfeeding: 'Breastfeeding woman' },
    reference: 'Reference to show',
    references: { both: 'Both side by side', efsa: 'EFSA (Europe)', nam: 'National Academies (US)' },
    adultsOnly: 'The values are for adults (EFSA: aged 18 and over). Children and teenagers have different values that this page does not show.',
  },
  result: {
    title: 'Reference values',
    efsaTitle: 'EFSA, European Food Safety Authority (2010)',
    efsaNote: 'Adequate intake of total water: drinking water, other drinks and the water in food.',
    namTitle: 'US National Academies (2004)',
    namNote: 'Adequate intake of total water for healthy, sedentary people in temperate climates.',
    total: 'Total water a day',
    litres: (litres) => `${litres} L`,
    drinksShare: (percent) => `From drinks (about ${percent}%)`,
    drinks: 'In glasses',
    glasses: (glasses, ml) => `About ${glasses} glasses of ${ml} ml`,
    efsaNoSplit: 'This page does not split EFSA’s value into drinks and food.',
    namNotShown: 'This page does not show a National Academies value for pregnancy or breastfeeding.',
    heatNote:
      'Water needs rise with heat and with exercise. These values do not cover those cases, and this page gives no number for them.',
  },
  how: {
    title: 'How it works',
    paragraphs: [
      'This page does not calculate from your body weight or your activity. It shows two published adequate intakes for the group you pick, side by side, so you can see that authorities give different figures.',
      'EFSA (2010) sets an adequate intake of total water for adults aged 18 and over of 2.0 L a day for women and 2.5 L for men, 2.3 L in pregnancy and 2.7 L during breastfeeding. EFSA’s table says the values include water from beverages of all kinds, including drinking and mineral water, and from food moisture.',
      'The US National Academies (2004) give about 2.7 L of total water a day for women and 3.7 L for men, for healthy, sedentary people in temperate climates. They state that about 80 percent of people’s total water comes from drinking water and beverages, including caffeinated ones, and the other 20 percent from food. The page applies that share to show drinks alone: 80% of 2.7 L is 2.2 L, and 80% of 3.7 L is 3.0 L.',
      'Glasses are 250 ml, a size chosen for this page. Drinks alone of 2.2 L are about 9 glasses, and 3.0 L about 12 glasses.',
      'To read the result: the National Academies’ figures are higher than EFSA’s. This page does not say which is right; it shows both so you can see the spread. Both are totals that include food, not a target for drinks alone.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'These are reference values for healthy adults, not a target or a prescription. They describe total water from drinks and food together, not drinks alone. Water needs rise with heat and with exercise, and this page gives no number for those cases. Children, teenagers and people with a medical condition can have different needs. The result is general information, not medical advice or a diagnosis. Ask a doctor or a registered dietitian about how much to drink, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How much water should I drink a day?',
      answer:
        'This page does not set a personal target. EFSA’s adequate intake of total water is 2.0 L a day for women and 2.5 L for men, and the US National Academies’ is about 2.7 L and 3.7 L. These figures include water from food, so drinks alone are less: the National Academies say about 80 percent of total water comes from drinks.',
    },
    {
      question: 'Why do EFSA and the National Academies give different numbers?',
      answer:
        'They are separate reviews by separate bodies, and the National Academies’ figures are higher than EFSA’s. This page does not say which is right; it shows both. Treat either as a reference, not a rule for your own body.',
    },
    {
      question: 'Do coffee and tea count?',
      answer:
        'The National Academies say about 80 percent of total water comes from drinking water and beverages, including caffeinated ones. EFSA’s table counts water from beverages of all kinds. Both count drinks toward total water.',
    },
    {
      question: 'Do I need more water when I exercise or when it is hot?',
      answer:
        'Yes, water needs rise with heat and with exercise. The National Academies say that very active people and people who live in hot climates may need more than their figures. This page gives no number for it.',
    },
    {
      question: 'Are the values different in pregnancy and breastfeeding?',
      answer:
        'EFSA’s adequate intake is 2.3 L a day in pregnancy and 2.7 L during breastfeeding, compared with 2.0 L for other women. This page does not show a National Academies value for those groups. Ask your doctor or midwife what suits you.',
    },
  ],
};
