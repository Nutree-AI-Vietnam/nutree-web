import type { ComparePageCopy } from '../../types';

export const MYFITNESSPAL_EN: ComparePageCopy = {
  metaTitle: 'MyFitnessPal alternative: how Nutree compares (2026)',
  metaDescription:
    'Looking for a MyFitnessPal alternative? See how Nutree compares on logging, nutrients, device connections and plans, and where MyFitnessPal is stronger.',
  h1: 'MyFitnessPal alternative: how Nutree compares',
  intro:
    'Looking for a MyFitnessPal alternative, or just weighing it against another app? This page sets MyFitnessPal next to Nutree, an AI nutrition app, using each app’s own pages, and says plainly where MyFitnessPal is the stronger choice.',
  answer: [
    'If you want one app for food, exercise, water and nutrients beyond the macros, and you want it connected to your watch or other apps, MyFitnessPal is built for that and you may well stay with it.',
    'If you mostly want quick logging from a photo, a barcode or a sentence, plus a weekly calorie budget that spreads a heavy day across the days you have left, Nutree may suit you. Both apps can log from a photo or a barcode; the difference is in what surrounds the logging.',
  ],
  competitorPlanCell: 'Has a free tier; paid plans called Premium and Premium Plus',
  competitorPlan:
    'MyFitnessPal’s own pages describe a free tier with a basic set of tools and paid plans named Premium and Premium Plus. On those pages, barcode scan, meal scan and voice logging are listed under Premium.',
  strongerIntro:
    'These points come from MyFitnessPal’s own pages, and they are real strengths. Whether they matter depends on what you want to track.',
  stronger: [
    {
      title: 'More than food: exercise, steps and water',
      text: 'MyFitnessPal’s store listings describe an integrated tracker for workouts and steps and a built-in water tracker next to food logging, so one app can hold meals, activity and hydration. Its pages also mention a fasting tracker and logging for GLP-1 medication.',
      sourceIds: ['app-store', 'google-play', 'home'],
    },
    {
      title: 'Nutrients beyond the macros',
      text: 'Its site says it tracks macros, vitamins and other micronutrients, and its App Store listing mentions custom targets for protein, sodium, fiber and more. If you watch more than calories and macros, that depth matters.',
      sourceIds: ['home', 'app-store'],
    },
    {
      title: 'Connections to your devices and other apps',
      text: 'Its Premium page says it connects to Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit, Health Connect, smart scales and many more. Nutree’s own pages do not state any such connection.',
      sourceIds: ['premium'],
    },
    {
      title: 'More ways to log, and a food search',
      text: 'Besides barcode and photo, its pages describe voice logging, a food search that includes restaurant menu items and recipes you save yourself, and an AI coach you can ask about your nutrition.',
      sourceIds: ['home', 'premium', 'app-store'],
    },
    {
      title: 'More app languages',
      text: 'Its App Store listing names languages Nutree does not list, such as Italian, Korean and Portuguese. Vietnamese is not among them.',
      sourceIds: ['app-store'],
    },
  ],
  suits: {
    competitor: [
      'want one app for food, exercise, water and nutrients beyond the macros',
      'use a watch, smart scale or other fitness apps that you want connected',
      'need a language that Nutree does not list',
      'like to begin with the basic tools and add a paid plan later',
    ],
    nutree: [
      'mostly log from a photo, a barcode or a sentence and edit the result afterwards',
      'want a weekly budget that rebalances the days you have left after a heavy day',
      'want targets built from your body and goal, plus meal suggestions with recipes',
      'use the app in Vietnamese, Spanish, French, German, Japanese or Chinese as well as English',
      'are fine with a paid subscription app',
    ],
  },
  faq: [
    {
      question: 'Is there an app like MyFitnessPal that logs from a photo?',
      answer:
        'Yes, more than one. Nutree logs a meal from a photo, a barcode or a plain-text description, and the AI breaks the meal into ingredients and macros. MyFitnessPal also has a camera-based Meal Scan, which its pages list under Premium. The table above shows how the rest of the two apps differ.',
    },
    {
      question: 'Does Nutree connect to Apple Health or fitness devices?',
      answer:
        'Nutree’s own pages do not state a connection to Apple Health, Health Connect or wearables, so this page cannot say yes. MyFitnessPal’s Premium page lists Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit and Health Connect. If device sync matters to you, check the store listing before you subscribe.',
    },
    {
      question: 'How is a weekly calorie budget different from a daily goal?',
      answer:
        'A daily goal gives each day its own number. Nutree’s budget is for the week: extra or unused calories are shared across the days still left, within daily limits, so one heavy day does not reset tomorrow to the original plan. MyFitnessPal’s pages do not describe a weekly rebalancing budget. That says nothing about the app beyond what its pages state.',
    },
    {
      question: 'Which languages do the two apps support?',
      answer:
        'Nutree runs in English, Vietnamese, Spanish, French, German, Japanese and Simplified Chinese. MyFitnessPal’s App Store listing names English, Spanish, French, German, Japanese and Chinese but not Vietnamese, plus others such as Italian, Korean and Portuguese.',
    },
  ],
  trademark: 'MyFitnessPal is a trademark of its owner. Nutree is not affiliated with or endorsed by MyFitnessPal.',
};
