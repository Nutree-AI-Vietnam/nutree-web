import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_EN: MicronutrientCopy = {
  metaTitle: 'Micronutrient calculator: iron, fiber, potassium | Nutree',
  metaDescription:
    'Micronutrient calculator: see your daily targets for iron, fiber, potassium, vitamins and minerals by age and sex, plus sodium and added-sugar limits.',
  h1: 'Micronutrient calculator',
  intro:
    'Choose sex, age and diet to see the daily targets the Nutree app uses for iron, fiber and potassium, the maximum it uses for sodium and added sugar, and the other vitamins and minerals it sets a goal for.',
  form: {
    legend: 'Your details',
    diet: 'Diet',
    diets: {
      mixed: {
        label: 'With meat or fish',
        hint: 'Iron uses the 15% absorption column: more than 90 g of meat or fish a day, or more than 75 mg of vitamin C.',
      },
      plant: {
        label: 'Vegetarian or vegan',
        hint: 'Iron uses the 10% absorption column, the one for vegetarian and vegan diets.',
      },
    },
    outOfRange: 'Enter a whole age from 12 to 120.',
  },
  result: {
    title: 'Daily targets',
    max: 'Max',
    vitamins: 'Other vitamins',
    minerals: 'Other minerals',
    note: 'Iron, fiber, potassium, sodium and added sugar are rounded to a whole number, the same way the app card shows them.',
  },
  nutrients: {
    iron: 'Iron',
    fiber: 'Fiber',
    potassium: 'Potassium',
    sodium: 'Sodium',
    'added-sugar': 'Added sugar',
    'vitamin-a': 'Vitamin A',
    'vitamin-c': 'Vitamin C',
    'vitamin-d': 'Vitamin D',
    'vitamin-e': 'Vitamin E',
    'vitamin-k': 'Vitamin K',
    thiamin: 'Vitamin B1',
    riboflavin: 'Vitamin B2',
    niacin: 'Vitamin B3',
    'vitamin-b6': 'Vitamin B6',
    folate: 'Folate',
    'vitamin-b12': 'Vitamin B12',
    calcium: 'Calcium',
    magnesium: 'Magnesium',
    phosphorus: 'Phosphorus',
    zinc: 'Zinc',
    selenium: 'Selenium',
  },
  how: {
    title: 'How it works',
    paragraphs: [
      'The page looks up a published daily amount for the sex and age you enter. It does not use body weight. Sodium and added sugar do not change with age or sex: each is one ceiling for everyone from age 12.',
      'The figures come from Vietnam’s 2016 recommended intakes (Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, issued with Decision 2615/QĐ-BYT). These are the bands the Nutree app uses. The five amounts on the app’s home card are iron, fiber, potassium, sodium and added sugar. The vitamins and minerals under them are the other goals the app sets.',
      'Iron is table 19. The default column is 15% absorption, for a diet with more than 90 g of meat or fish a day or more than 75 mg of vitamin C. Vegetarian and vegan diets use the 10% column. Girls aged 12–14 use the menstruating row. Men aged 20–49 are 7.9 mg in the table; the app card rounds that to 8 mg, and this page does the same for all five home-card amounts.',
      'Fiber is table 15. Men aged 20–49 are 38 g a day and women aged 20–49 are 25 g. For boys aged 12–14 the book prints 29–31 g; this page uses 31 g, the top of that range. Potassium is the adequate intake in appendix 7, not the dietary goal above 3,510 mg: 2,500 mg for men and 2,000 mg for women from age 20.',
      'Sodium is the dietary goal in appendix 7: under 2,000 mg a day, about 5 g of salt, from age 12. Added sugar is a fixed 25 g. Section 4.3 of the book quotes WHO: keep those sugars under 10% of energy, and under 5% as a further reduction. Five percent of 2,000 kcal is 25 g. The app applies that 25 g to every age and sex, and this page does too.',
    ],
  },
  limits: {
    title: 'Limits of this page',
    text: 'The results are population reference values for people who are not pregnant or breastfeeding. They are general information, not a prescription, a diagnosis or a promise about health. The tables used here start at age 12, and anyone under 18 should ask a doctor or a dietitian before treating a number as their own target. Ask a professional if you are pregnant, breastfeeding, under 18, have a medical condition or a history of an eating disorder. The page does not measure what you ate, and it does not show saturated fat, which the app caps from the day’s calories.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'Which micronutrients does this match?',
      answer:
        'The first five are the ones on the Nutree home card: iron, fiber, potassium, and a maximum for sodium and added sugar. The vitamins and minerals below are the other daily goals the app sets from the same 2016 Vietnamese tables.',
    },
    {
      question: 'Why is iron 8 mg for a man of 30?',
      answer:
        'Table 19 prints 7.9 mg a day for men aged 20–49 on the 15% absorption column. The app card rounds that to a whole number, 8 mg. Women aged 20–49 are 17.4 mg in the table, shown here as 17 mg.',
    },
    {
      question: 'Why is added sugar 25 g for everyone?',
      answer:
        'The app uses one ceiling, 25 g of added sugar a day, at every age. That is 5% of 2,000 kcal, the further reduction quoted in section 4.3 of the 2016 book. It is not recalculated from your own calorie target.',
    },
    {
      question: 'Does the page cover pregnancy?',
      answer:
        'No. The bands here are for people who are not pregnant or breastfeeding. The 2016 book has separate rows for pregnancy and lactation. Ask a doctor or a dietitian for those.',
    },
    {
      question: 'What changes on a vegetarian diet?',
      answer:
        'Only iron. The page then uses the 10% absorption column. For a woman of 30 that column is 26.1 mg, shown as 26 mg. The other nutrients stay on the same rows.',
    },
  ],
};
