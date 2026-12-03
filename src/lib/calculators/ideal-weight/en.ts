import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_EN: IdealWeightCopy = {
  metaTitle: 'Healthy weight range calculator and ideal weight | Nutree',
  metaDescription:
    'See the weight range that matches BMI 18.5–24.9 at your height, next to four classic ideal weight formulas shown as historical estimates, with sources.',
  h1: 'Healthy weight range calculator',
  intro:
    'Enter your sex and height to see the weight range that matches BMI 18.5–24.9 at your height. Below it, four classic “ideal weight” formulas are shown as historical estimates. There is no single ideal weight.',
  form: {
    legend: 'Your details',
    outOfRange: 'The tool is for adults with a height of 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Your result',
    rangeTitle: 'Weight range at BMI 18.5–24.9 (WHO)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'This is the WHO adult BMI range of 18.5–24.9 applied to your height. It is the health reference on this page.',
    classicTitle: 'Classic formulas (historical estimates)',
    classicNote:
      'These formulas were built from height-weight tables and for drug dosing, not as health targets. They turn a height into one number and ignore age, build and ethnicity. They are shown for reference only.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'The classic formulas are written for heights from 5 feet (152.4 cm) upward, so they are not shown at this height. The BMI range above still applies.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'The range is the weight at BMI 18.5 and at BMI 24.9 for your height, which is BMI × height in metres squared. BMI 18.5–24.9 sits inside the “normal range” of the WHO adult classification (18.50–24.99), and the values are the same for men and women. For example, at 1.70 m the range is 18.5 × 2.89 = 53.5 kg to 24.9 × 2.89 = 72.0 kg.',
      'The four classic formulas estimate weight from height alone, as an intercept plus a slope for each inch over 5 feet. Devine (1974): men 50 kg + 2.3 kg per inch, women 45.5 kg + 2.3 kg per inch. Robinson (1983): men 52 kg + 1.9 kg, women 49 kg + 1.7 kg. Miller (1983): men 56.2 kg + 1.41 kg, women 53.1 kg + 1.36 kg. Hamwi (1964): men 106 lb + 6 lb, women 100 lb + 5 lb, converted to kilograms here.',
      'Pai and Paloucek (2000) traced these equations to height-weight tables and to drug dosing. Devine’s equations match an old rule of thumb from such tables, and later equations fitted to insurance tables came out similar to his. They agree with each other because the tables they came from broadly agree, not because they define a healthy weight.',
      'Because each formula gives one number for a height, none of them can tell you what a healthy weight is for you. The BMI range is the health reference used on this page, and it has limits of its own, described below.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'There is no single ideal weight. BMI uses only height and weight, so it cannot tell muscle from fat and does not show where fat is stored, and the WHO values do not change with age or sex. WHO notes that the same BMI may not mean the same degree of fatness in different populations. The classic formulas were built for drug dosing, and clinicians who still use them favour a range of weights over a single number. The tool is for adults. The result is general information, not medical advice or a diagnosis, and it does not say that you should gain or lose weight. Ask a doctor about your weight, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'What is my ideal weight?',
      answer:
        'There is no single ideal weight. This page shows the weight range that matches BMI 18.5–24.9 at your height, which is the WHO reference range for adults, and four classic formulas as historical estimates.',
    },
    {
      question: 'Why do the four formulas give different numbers?',
      answer:
        'They come from different tables and rules of thumb. Devine and Hamwi are simple rules, while Robinson and Miller were fitted to the 1959 and 1983 Metropolitan Life height-weight tables. At 170 cm the four numbers differ by less than 2 kg, which is small next to the width of the BMI range.',
    },
    {
      question: 'Are these formulas health targets?',
      answer:
        'No. They were built from height-weight tables and for drug dosing, where they were used as a stand-in for lean body weight. They were not designed to say which weight is healthiest, and the BMI range is the health reference here.',
    },
    {
      question: 'Why is the BMI range so wide?',
      answer:
        'People of the same height differ in build, so one weight cannot fit everyone. At 1.70 m the range runs from 53.5 kg to 72.0 kg, a spread of about 18 kg. A weight anywhere in the range gives a BMI within 18.5–24.9.',
    },
    {
      question: 'Why are the classic formulas missing at my height?',
      answer:
        'They are written for heights from 5 feet (152.4 cm) upward, because they add a fixed amount for each inch above that. Below 152.4 cm the tool shows only the BMI range.',
    },
  ],
};
