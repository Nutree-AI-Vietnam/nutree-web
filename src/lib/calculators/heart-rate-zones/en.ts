import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_EN: HeartRateZonesCopy = {
  metaTitle: 'Heart rate zone calculator: target ranges by age | Nutree',
  metaDescription:
    'Estimate maximum heart rate by 220 − age and by Tanaka, then the moderate and vigorous target ranges the American Heart Association gives, with sources.',
  h1: 'Heart rate zone calculator',
  intro:
    'Enter your age, and a resting heart rate if you know it, to see two estimates of your maximum heart rate and the moderate and vigorous target ranges that follow, with the formulas and their limits.',
  form: {
    legend: 'Your details',
    age: 'Age (years)',
    resting: 'Resting heart rate, optional (bpm)',
    restingHint: 'Counted while you are calm and sitting or lying down. Leave it empty to skip the reserve version.',
    outOfRange: 'The tool is for adults aged 18 to 80.',
    restingRejected: 'The resting heart rate must be a whole number from 30 to 120 bpm, so the reserve version is not shown.',
  },
  result: {
    title: 'Your result',
    maxTitle: 'Estimated maximum heart rate',
    byAge: '220 − age',
    tanaka: 'Tanaka: 208 − 0.7 × age',
    bpm: 'bpm',
    rangesTitle: 'Target ranges as a share of maximum',
    moderate: 'Moderate intensity, 50–70%',
    vigorous: 'Vigorous intensity, 70–85%',
    reserveTitle: 'With heart rate reserve (Karvonen method)',
    reserveHint:
      'Enter a resting heart rate to see the same two ranges worked from your heart rate reserve, which is maximum minus resting heart rate.',
    spread:
      'These are averages for groups of people. Your own maximum can be well away from either formula, so treat the numbers as a rough guide, not a limit or a target to hit exactly.',
    medication:
      'If you take heart medication, such as a beta blocker, or have a heart condition, your heart rate responds differently and these ranges may not apply to you. Ask your doctor which heart rate is right for you.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'Maximum heart rate is estimated two ways. The American Heart Association gives 220 minus your age. Tanaka, Monahan and Seals (2001) combined 351 studies covering 18,712 people, found 208 − 0.7 × age, and checked it in 514 healthy adults. The two agree at age 40; Tanaka’s figure is a little lower for younger adults and higher for older ones, and its authors found that 220 − age underestimates the maximum in older adults.',
      'The American Heart Association describes moderate-intensity activity as about 50–70% of maximum heart rate and vigorous activity as about 70–85%. The tool multiplies each maximum by those percentages and rounds to a whole beat. With 220 − age it reproduces the American Heart Association’s own table: at 30 years, for example, 50–85% is 95–162 bpm.',
      'If you enter a resting heart rate, the tool also shows the heart rate reserve version, known as the Karvonen method. The reserve is maximum minus resting heart rate, and the target is the reserve times the percentage, plus the resting heart rate. Because it starts from your resting rate, a lower resting rate gives lower targets at the same percentage.',
      'This page applies the same 50–70% and 70–85% to the reserve. Other guidance uses different percentages for the reserve (the American College of Sports Medicine is quoted as calling 40–59% of reserve moderate), so the two tables are not interchangeable and are shown separately. The moderate and vigorous ranges meet at 70%.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'Both formulas describe averages across groups of people, and individual maximum heart rate varies widely: a 2025 paper reports that 220 − age can be off by 7 to 20 beats. The tool is for healthy adults aged 18 to 80; it does not suit children and teenagers or pregnant women. Some drugs and medications affect heart rate and may lower the maximum, and a heart condition changes what is appropriate, so anyone who takes heart medication, such as a beta blocker, or has a heart condition must ask a doctor which heart rate to aim for. The result is general information, not medical advice, a diagnosis or a training plan. Ask a doctor before you start or step up exercise, especially if you are pregnant, under 18, have a medical condition or a heart condition.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'Which maximum heart rate formula should I use?',
      answer:
        'Neither is exact. 220 − age is the one the American Heart Association uses for its target ranges. Tanaka’s equation comes from 351 studies and a laboratory check in 514 healthy adults. The page shows both so you can see how far apart they are; each is only an estimate of a number that varies from person to person.',
    },
    {
      question: 'What is the difference between the two tables?',
      answer:
        'The first applies the percentages to your estimated maximum. The second, the heart rate reserve (Karvonen) method, applies them to the gap between your maximum and your resting heart rate and then adds the resting rate back. It uses a number you measured yourself, but the maximum inside it is still an estimate.',
    },
    {
      question: 'Why does the page not show five zones or a “fat-burning zone”?',
      answer:
        'The page shows only what a source we opened states. The American Heart Association describes two intensities, moderate and vigorous, with percentages of maximum. Five-zone charts and “fat-burning zone” labels are common, but we did not find an authoritative source that sets one agreed list of boundaries for them, so the page does not present them as established.',
    },
    {
      question: 'Can I judge intensity without measuring heart rate?',
      answer:
        'Yes. The CDC describes moderate-intensity activity as a level where you can talk but not sing, and as a 5 or 6 on a scale of 0 to 10. Heart rate is one way to gauge effort, not the only one, and it is less useful if a medication changes your heart rate.',
    },
    {
      question: 'I take a beta blocker or have a heart condition. Can I use these ranges?',
      answer:
        'Not on your own. The American Heart Association says that some drugs and medications affect heart rate, so you may have a lower maximum heart rate and target zone, and it advises asking your health care professional what your heart rate should be if you have a heart condition or take medication.',
    },
  ],
};
