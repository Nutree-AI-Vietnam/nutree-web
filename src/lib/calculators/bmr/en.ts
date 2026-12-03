import type { BmrCopy } from './types';

export const BMR_EN: BmrCopy = {
  metaTitle: 'BMR calculator: three equations side by side | Nutree',
  metaDescription:
    'Estimate your basal metabolic rate with Mifflin-St Jeor, revised Harris-Benedict and, with body fat, Katch-McArdle, side by side with sources.',
  h1: 'BMR calculator',
  intro:
    'Enter your details to see your basal metabolic rate (BMR), the energy your body uses at rest, from three published equations side by side.',
  form: {
    legend: 'Your details',
    bodyFat: 'Body fat (optional)',
    bodyFatHint: 'Only the Katch-McArdle equation uses it. Leave it empty to see the other two.',
    bodyFatInvalid: 'Body fat should be between 3% and 60%. The Katch-McArdle value is not shown.',
    outOfRange: 'The tool is for adults aged 18 to 80, 130–220 cm tall, weighing 35–250 kg.',
  },
  result: {
    title: 'Your result',
    perDay: 'kcal/day',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'The equation the TDEE calculator uses.',
    harris: 'Revised Harris-Benedict',
    harrisNote: 'Roza and Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Uses your lean mass: weight minus body fat.',
    katchMissing: 'Enter your body fat to see this one.',
    why: 'The equations differ because each was fitted to a different group of people and uses different inputs: two use sex, age, height and weight, while Katch-McArdle uses lean mass only. Mifflin and colleagues (1990) also found that the original 1919 Harris-Benedict equations overestimated measured resting energy by 5% in their sample.',
    next: { before: 'For your total daily needs, use the ', after: '.' },
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'BMR is the energy the body uses at complete rest. This page shows three published equations for it, so you can see how far they differ.',
      'Mifflin-St Jeor (Mifflin et al., 1990) was derived from 498 healthy adults aged 19–78 whose resting energy was measured by indirect calorimetry: 10 × weight (kg) + 6.25 × height (cm) − 5 × age (years), then +5 for men or −161 for women. It is the equation the TDEE calculator uses, so both pages show the same number.',
      'The revised Harris-Benedict equation (Roza and Shizgal, 1984) re-fitted the original 1919 equations on 337 people. For men it is 88.362 + 13.397 × weight + 4.799 × height − 5.677 × age; for women, 447.593 + 9.247 × weight + 3.098 × height − 4.330 × age, with weight in kg and height in cm. The authors report that it estimates the resting energy expenditure of a normal subject with a precision of 14%.',
      'Katch-McArdle is 370 + 21.6 × lean body mass (kg). Lean mass is your weight minus the body fat share you enter. It has no term for sex or age, so it is only as good as your body fat figure: an estimate that is off passes straight into the result.',
      'To read the result: the three numbers estimate the same thing in kcal a day, rounded to the nearest 10, and they will not match exactly. BMR is not what you eat in a day; total daily energy also includes activity, which the TDEE calculator adds.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'Every figure is an estimate. The equations were fitted to groups of adults, so one person’s real resting energy can differ; Roza and Shizgal report a precision of 14% for theirs. Katch-McArdle depends on your body fat figure, which is itself an estimate. The tool is for adults; it does not suit children and teenagers, pregnant or breastfeeding women, or people with a medical condition. The result is general information, not medical advice or a diagnosis. Ask a doctor or a registered dietitian before you change how you eat, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'What is BMR?',
      answer:
        'Basal metabolic rate is the energy the body uses at rest. The equations on this page estimate it in kcal a day from sex, age, height and weight, or from lean mass.',
    },
    {
      question: 'Which equation does the TDEE calculator use?',
      answer:
        'Mifflin-St Jeor. The BMR shown here for that equation is the figure the TDEE calculator starts from before it applies an activity level.',
    },
    {
      question: 'Why do the three results differ?',
      answer:
        'Each equation was fitted to different people and uses different inputs. Mifflin-St Jeor (498 adults, 1990) and the revised Harris-Benedict equation (337 people, 1984) use sex, age, height and weight; Katch-McArdle uses lean mass only. The three numbers rarely match exactly, and none is a measurement of your own body.',
    },
    {
      question: 'Do I need to enter my body fat?',
      answer:
        'No. Without it you get the first two equations. With it the page adds Katch-McArdle, which uses lean mass, and that value is only as good as your body fat estimate.',
    },
    {
      question: 'Is BMR the number of calories I should eat?',
      answer:
        'No. BMR is energy at rest. Total daily energy also includes activity, and what you eat depends on your own situation; the TDEE calculator adds an activity level to the Mifflin-St Jeor figure. This page gives information, not a plan.',
    },
  ],
};
