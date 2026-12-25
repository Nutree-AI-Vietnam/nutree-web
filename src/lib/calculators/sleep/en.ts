import type { SleepCopy } from './types';

export const SLEEP_EN: SleepCopy = {
  metaTitle: 'Sleep calculator: bedtime and wake time by age | Nutree',
  metaDescription:
    'Find bedtimes or wake-up times that fit the sleep duration the AASM recommends for your age group, with minutes to fall asleep and optional 90-minute cycles.',
  h1: 'Sleep calculator',
  intro:
    'Choose an age group, enter the time you need to wake up or the time you plan to go to bed, and add the minutes it takes you to fall asleep, to see times that fit the recommended amount of sleep, with the sources and the limits.',
  form: {
    legend: 'Your details',
    ageGroup: 'Age group',
    ageGroups: {
      child: { label: 'Child, 6 to 12 years', hint: 'AASM: 9 to 12 hours of sleep' },
      teen: { label: 'Teenager, 13 to 17 years', hint: 'AASM: 8 to 10 hours of sleep' },
      adult: { label: 'Adult, 18 years and over', hint: 'AASM and Sleep Research Society: 7 or more hours of sleep' },
    },
    modeLegend: 'I know my',
    modeWake: 'Wake-up time',
    modeBed: 'Bedtime',
    wakeTime: 'Wake-up time',
    bedTime: 'Bedtime',
    latency: 'Minutes to fall asleep',
    latencyHint: 'A starting value of 15 for you to change; it is not an average.',
    outOfRange: 'Enter a time, and a whole number of minutes to fall asleep from 0 to 120.',
  },
  result: {
    title: 'Your result',
    bedtimes: 'Go to bed at',
    wakeTimes: 'Wake up at',
    recommended: {
      child: 'The AASM recommends 9 to 12 hours of sleep per 24 hours for children aged 6 to 12, on a regular basis.',
      teen: 'The AASM recommends 8 to 10 hours of sleep per 24 hours for teenagers aged 13 to 18, on a regular basis.',
      adult: 'The AASM and the Sleep Research Society recommend 7 or more hours of sleep per night for adults, on a regular basis.',
    },
    duration: (hours) => `${hours} hours of sleep`,
    cyclesTitle: 'As 90-minute cycles',
    cyclesNote:
      'A sleep cycle starts over every 80 to 100 minutes, so 90 minutes is a rounded figure, and cycles vary between people and through the night. The recommended duration above is the evidence-based part; cycles are only another way to read the same times.',
    cycle: (count, hours, minutes) => `${count} cycles, ${minutes === '0' ? `${hours} h` : `${hours} h ${minutes} min`}`,
    evidenceNote:
      'Times assume you fall asleep after the minutes you entered and then sleep through. They fit the recommended duration; they do not promise how you will feel.',
    hour12: true,
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'The page works backwards or forwards from one time. If you enter a wake-up time, it subtracts the sleep duration and the minutes you take to fall asleep to give a bedtime. If you enter a bedtime, it adds the minutes to fall asleep and the sleep duration to give a wake-up time. Times wrap past midnight: a 7:00 AM wake-up with 8 hours of sleep and 15 minutes to fall asleep gives 10:45 PM the evening before.',
      'The durations come from two consensus statements of the American Academy of Sleep Medicine (AASM). For adults, the AASM and the Sleep Research Society recommend 7 or more hours per night on a regular basis, and add that more than 9 hours may be appropriate for young adults, people recovering from sleep debt and people with illnesses. For children aged 6 to 12 the AASM recommends 9 to 12 hours per 24 hours, and for teenagers aged 13 to 18, 8 to 10 hours. The page shows whole hours inside those ranges; for adults, 7, 8 and 9 hours.',
      'For adults the page also shows the times as multiples of 90 minutes. The NHLBI says a sleep cycle starts over every 80 to 100 minutes and that there are usually four to six cycles a night, so 90 minutes is a rounded figure; five cycles is 7 hours 30 minutes and six is 9 hours. The mix of sleep stages also changes through the night, and the recommended duration is the evidence-based part, so cycles are only another way to read the same times. They are not shown for children and teenagers, because the NHLBI notes that sleep patterns change as people mature.',
      'The AASM statements for children under 6 count naps in the 24 hours, so a bedtime for the night alone cannot be worked out from them, and those ages are not included.',
      'To split a day\'s calories into protein, carbohydrate and fat, use the [macro calculator](/en/macro-calculator).',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'The recommended durations are amounts of sleep for groups of people, not a promise about how you will feel or how well you will sleep, and individual sleep need varies with genetic, behavioural, medical and environmental factors, as the AASM statement notes. The tool assumes you fall asleep after the minutes you enter and sleep through; real nights are less regular. The times are general information, not medical advice, and the tool does not diagnose or treat any sleep problem. If you have ongoing trouble sleeping, talk to a doctor. Ask a doctor too if you are pregnant, under 18 or have a medical condition and are unsure how much sleep is right for you.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How many hours of sleep do I need?',
      answer:
        'The AASM and the Sleep Research Society recommend 7 or more hours a night for adults on a regular basis. The AASM recommends 9 to 12 hours for children aged 6 to 12 and 8 to 10 hours for teenagers aged 13 to 18. Individual need varies, so these are recommendations for groups, not a number that fits every person.',
    },
    {
      question: 'What time should I go to bed if I wake up at 6:30 AM?',
      answer:
        'If you take 15 minutes to fall asleep, 7 hours of sleep means being in bed by 11:15 PM, 8 hours by 10:15 PM and 9 hours by 9:15 PM. Enter your own wake-up time and minutes to fall asleep above to see your times.',
    },
    {
      question: 'Is a sleep cycle really 90 minutes?',
      answer:
        'Roughly. The NHLBI says a cycle starts over every 80 to 100 minutes, with usually four to six cycles a night, and that deep sleep is more common early in the night and REM sleep later. So 90 minutes is a rounded figure, and counting cycles is not a substitute for the recommended duration.',
    },
    {
      question: 'Why are there no times for babies and young children?',
      answer:
        'The AASM recommendations for children under 6 are given per 24 hours including naps, so they do not turn into a single bedtime for the night. For infants under 4 months the AASM gave no recommendation, citing wide normal variation and limited evidence.',
    },
    {
      question: 'Can this tool help with insomnia or poor sleep?',
      answer:
        'No. It only does arithmetic with the recommended duration and the times you enter, and it does not diagnose or treat anything. If you have ongoing trouble sleeping, talk to a doctor.',
    },
    {
      question: 'How much sleep do I need by age?',
      answer:
        'The AASM recommends 9 to 12 hours of sleep per 24 hours for children aged 6 to 12, 8 to 10 hours for teenagers aged 13 to 17, and 7 or more hours per night for adults. The calculator uses those ranges. Individual need varies, so these are recommendations for groups, not a number that fits every person.',
    },
  ],
};
