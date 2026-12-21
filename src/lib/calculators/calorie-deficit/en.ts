import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_EN: CalorieDeficitCopy = {
  metaTitle: 'Calorie deficit calculator: daily target by pace | Nutree',
  metaDescription:
    'Calorie deficit calculator: pick a pace of 0.25–1 kg a week to see your maintenance calories, the daily deficit for that pace and the daily calorie target.',
  h1: 'Calorie deficit calculator',
  intro:
    'Enter your details and pick a pace to see your estimated maintenance calories, the daily deficit for that pace and the daily target it leaves, with the rule of thumb behind it and its limits.',
  form: {
    legend: 'Your details',
    pace: 'Pace',
    paceOption: (amount, unit) => `${amount} ${unit} a week`,
    outOfRange: 'The tool is for adults aged 18 to 80, 130–220 cm tall, weighing 35–250 kg.',
  },
  result: {
    title: 'Your result',
    maintenance: 'Estimated maintenance',
    deficit: 'Daily deficit for this pace',
    target: 'Daily target',
    below: 'Below maintenance',
    perDay: 'kcal/day',
    belowValue: (percent) => `${percent}%`,
    floorTitle: 'Lowest intake shown',
    floorText: (floor, sex) =>
      `At this pace the target would fall under ${floor} kcal a day, the lowest intake Harvard Health Publishing gives for ${
        sex === 'female' ? 'women' : 'men'
      } outside a health professional’s supervision. So the tool shows that floor, not a recommendation: the pace you chose is too fast for your body size.`,
    slowerPace: (pace) => `A slower pace, ${pace}, would keep the target at or above the floor.`,
    noPaceFits:
      'Even the slowest pace here would fall under the floor. Please talk to a doctor or a registered dietitian.',
    fastNote:
      'This pace is faster than the 1 to 2 pounds (about 0.45–0.9 kg) a week that the CDC describes as gradual and steady.',
    adaptNote:
      'Real weight loss runs slower than this rule of thumb predicts: as you lose weight your body adapts and uses less energy, so the same deficit removes less over time.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'Maintenance calories are your resting energy from the Mifflin–St Jeor equation (built from measurements of 498 adults) multiplied by the middle of the FAO/WHO/UNU band for your activity level. It is the same figure as on the [TDEE calculator](/en/tdee-calculator).',
      'Body fat is taken to hold about 7,700 kcal per kilogram, the metric form of the “3,500 kcal per pound” rule of thumb. The daily deficit is the pace times 7,700, divided by seven days. For example, 0.5 kg a week is 0.5 × 7,700 ÷ 7 = 550 kcal a day.',
      'Harvard Health Publishing says intake should not fall below 1,200 kcal a day for women or 1,500 kcal for men, except under the supervision of a health professional. If the daily target would be lower, the tool shows that floor instead of the target, says the pace is too fast for your body size and suggests a slower one.',
      'To read the result: the daily target is maintenance minus the deficit, and the percentage tells you how far below maintenance that is. The CDC describes about 1 to 2 pounds (0.45–0.9 kg) a week as a gradual, steady pace, and people who lose weight at that pace are more likely to keep it off; the 1 kg option is faster than that range and is flagged.',
      'The rule of thumb is a simplification. Hall and colleagues (2011) show that it ignores how the body adapts to weight loss, and that the response to a change in intake is slow, with a half-time of about a year, so actual loss is lower than the calculation suggests.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'Every figure is an estimate. Maintenance calories vary from person to person, the activity level is a broad band, and the 7,700 kcal rule of thumb does not describe how a real body responds over weeks and months. The tool is for adults; it does not suit children and teenagers, pregnant or breastfeeding women, or people with a medical condition. The result is general information, not medical advice, a diagnosis or a plan, and it does not tell you that you should lose weight. Ask a doctor or a registered dietitian before you cut calories, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How big a calorie deficit does a pace of 0.5 kg a week mean?',
      answer:
        'By the rule of thumb that a kilogram of body fat holds about 7,700 kcal, 0.5 kg a week is a deficit of 0.5 × 7,700 ÷ 7 = 550 kcal a day. The calculator rounds each figure to the nearest 10 kcal.',
    },
    {
      question: 'Why is my weight loss slower than the calculator says?',
      answer:
        'Because the 7,700 kcal per kilogram rule ignores the body’s adaptation. As weight falls, the body uses less energy, and Hall and colleagues (2011) found that the response to a change in intake is slow, with a half-time of about a year. Treat the pace as an upper estimate, not a promise.',
    },
    {
      question: 'What is the lowest number of calories I should eat?',
      answer:
        'Harvard Health Publishing says intake should not fall below 1,200 kcal a day for women or 1,500 kcal for men, except under the supervision of a health professional. This tool never shows a target below those floors.',
    },
    {
      question: 'How fast is too fast?',
      answer:
        'The CDC describes about 1 to 2 pounds (0.45–0.9 kg) a week as a gradual, steady pace and says people who lose weight at that pace are more likely to keep it off. The tool flags the 1 kg a week option as faster than that range, and flags any pace that would take you under the floor.',
    },
    {
      question: 'How accurate is the maintenance figure?',
      answer:
        'It is an estimate from the Mifflin–St Jeor equation and a typical activity band, so your real needs can differ. If your weight stays stable for a few weeks, the calories you eat in that time are a better guide to your own maintenance.',
    },
  ],
};
