import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_EN: CaloriesBurnedCopy = {
  metaTitle: 'Calories burned calculator: by activity and weight | Nutree',
  metaDescription:
    'Estimate calories burned walking, running, cycling, swimming and more from your weight and minutes, with MET values from the Compendium of Physical Activities.',
  h1: 'Calories burned calculator',
  intro:
    'Enter your weight, choose an activity and the minutes to see the calories for the session and for an hour, worked from the activity’s MET value in the Compendium of Physical Activities.',
  form: {
    legend: 'Your details',
    activity: 'Activity',
    minutes: 'Minutes',
    outOfRange: 'The tool takes a weight of 35–250 kg (77–551 lb) and 1 to 600 minutes.',
  },
  activities: {
    'walking-moderate': 'Walking, moderate pace, 4.5–5.5 km/h (2.8–3.4 mph)',
    'walking-brisk': 'Walking, brisk, 5.6–6.3 km/h (3.5–3.9 mph)',
    'walking-very-brisk': 'Walking, very brisk, 6.4–7.1 km/h (4.0–4.4 mph)',
    hiking: 'Hiking, cross-country',
    stairs: 'Climbing stairs',
    'running-easy': 'Running, 8.0–8.4 km/h (5.0–5.2 mph)',
    'running-moderate': 'Running, 9.7–10.1 km/h (6.0–6.3 mph)',
    'running-fast': 'Running, 10.8 km/h (6.7 mph)',
    'cycling-leisure': 'Cycling, leisure, under 16 km/h (10 mph)',
    'cycling-moderate': 'Cycling, 19–22 km/h (12–13.9 mph), moderate effort',
    'swimming-easy': 'Swimming laps, front crawl, slow, recreational',
    'swimming-fast': 'Swimming, front crawl, medium speed, vigorous effort',
    strength: 'Strength training, several exercises, 8–15 reps',
    yoga: 'Yoga, Hatha',
    housework: 'Housework, general cleaning',
    dancing: 'Dancing, recreational ballroom (waltz, foxtrot, swing)',
  },
  result: {
    title: 'Your result',
    session: 'Calories for this session',
    perHour: 'Calories for one hour',
    kcal: 'kcal',
    metLine: (met, code) => `MET value ${met}, Compendium code ${code}`,
    restNote: 'The figure includes the calories your body would have used at rest anyway during that time.',
    averageNote: 'MET values describe an average adult, so your own figure can be higher or lower.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'The calculator uses the MET method: calories = MET × body weight in kilograms × time in hours. A MET is a multiple of resting energy use, and the Compendium website gives the conversion as 1 MET = 1 kcal per kg per hour. Its per-minute formula (MET × 3.5 × weight ÷ 200) comes out about 5% higher; this page uses the rounder figure of 1.',
      'Each activity’s MET value and code come from the 2024 Adult Compendium of Physical Activities, an update of the 2011 Compendium (Ainsworth and colleagues), which was created to make results comparable across studies and is used to quantify the energy cost of physical activity in adults. For example, walking on level ground at 3.5–3.9 mph is code 17200 with a MET value of 4.8; at 70 kg for 30 minutes that is 4.8 × 70 × 0.5 = 168 kcal.',
      'To read the result: the first figure is for your session, and the second shows what a full hour of the same activity would come to at your weight. The MET value belongs to the activity as the Compendium describes it, so a different pace or effort gives a different figure. Walking and running speeds are for level, firm ground.',
      'The figure counts all the energy spent during the activity, including the calories the body would have used at rest anyway in that time. It is not the extra energy the activity adds.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'The Compendium values describe an average adult aged 19 to 59 doing the activity, and the Compendium does not correct them for age, body mass or sex; its website reports that standard MET values often underestimate measured energy cost, and by more for people who are older or have a higher body mass. Real effort also varies with speed, slope, technique and fitness, while the table gives one value for each described activity, so treat the result as an estimate. The tool is for adults; it does not suit children and teenagers or pregnant women. The result is general information, not medical advice, a diagnosis or a plan for weight or diet. Ask a doctor before you start or step up exercise, especially if you are pregnant, under 18, have a medical condition or a heart condition.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How many calories does a 30-minute walk burn?',
      answer:
        'It depends on your weight and pace. At 70 kg, brisk walking at 3.5–3.9 mph (MET 4.8) comes to 4.8 × 70 × 0.5 = 168 kcal in 30 minutes; at the same weight, a moderate pace of 2.8–3.4 mph (MET 3.8) comes to 133 kcal.',
    },
    {
      question: 'What is a MET?',
      answer:
        'A MET is a metabolic equivalent, a multiple of resting energy use. The Compendium website defines it as 3.5 ml of oxygen per kg per minute and converts 1 MET to about 1 kcal per kg per hour, so an activity with a MET value of 6 is counted as using six times the energy of rest.',
    },
    {
      question: 'Does the result include the calories I would burn at rest anyway?',
      answer:
        'Yes. MET × weight × time counts all the energy spent during the activity, including what the body would have used at rest in the same time. This tool does not subtract the resting amount to show only the extra energy of the activity.',
    },
    {
      question: 'Why might my real figure differ from the result?',
      answer:
        'The Compendium gives one MET value for each described activity, but real energy use also depends on speed, slope, technique, fitness, age and sex. The Compendium website reports that standard MET values often underestimate measured energy cost, so treat the result as an estimate.',
    },
    {
      question: 'Why are only these activities listed?',
      answer:
        'The page lists sixteen common activities, each taken from a row of the 2024 Adult Compendium, with its code shown in the result. An activity is listed only if its value could be read in the table.',
    },
  ],
};
