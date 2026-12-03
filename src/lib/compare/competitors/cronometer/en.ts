import type { ComparePageCopy } from '../../types';

export const CRONOMETER_EN: ComparePageCopy = {
  metaTitle: 'Cronometer alternative: how Nutree compares (2026)',
  metaDescription:
    'Looking for a Cronometer alternative? See how Nutree compares on nutrient depth, logging, platforms and plans, and where Cronometer is stronger.',
  h1: 'Cronometer alternative: how Nutree compares',
  intro:
    'Looking for a Cronometer alternative, or just weighing it against another app? This page sets Cronometer next to Nutree, an AI nutrition app, using each app’s own pages, and says plainly where Cronometer is the stronger choice.',
  answer: [
    'Cronometer is built for people who want to see their nutrition in detail: its pages describe a long list of vitamins, minerals and other compounds, named scientific data sources, nutrition scores and nutrient-gap tools, on web, iOS and Android. If that depth is what you are after, you may well stay with it.',
    'If you mostly want quick logging from a photo, a barcode, a sentence or your voice, a weekly calorie budget that spreads a heavy day across the days you have left, and meal ideas with recipes, in a phone app that also tracks vitamins and minerals, water and workouts, Nutree may suit you. Both apps track vitamins and minerals.',
  ],
  competitorPlanCell: 'Has a free Basic plan; paid plan called Gold',
  competitorPlan:
    'Cronometer’s own pages describe a free Basic plan that includes the barcode scanner, the food database and device integrations, and a paid plan named Gold. On those pages, photo logging, voice logging, the fasting timer, the in-app assistant Crono Coach and several insight tools are listed under Gold. This page quotes no prices.',
  strongerIntro:
    'These points come from Cronometer’s own pages. They are real strengths, and whether they matter depends on how closely you want to track.',
  stronger: [
    {
      title: 'Depth in nutrients and named data sources',
      text: 'Its pages describe tracking vitamins, minerals and other compounds in detail, with nutrition scores, an Oracle search that suggests foods to fill a nutrient gap, and charts. They also name the scientific food databases its data comes from, such as the Nutrition Coordinating Center database and the USDA database. Nutree tracks vitamins and minerals too; what Cronometer describes goes into more detail around them.',
      sourceIds: ['track-food', 'gold', 'photo-voice'],
    },
    {
      title: 'Web, iOS and Android',
      text: 'Its pages say Cronometer is available on web, iOS and Android, so you can also log from a computer. Nutree is a phone app for iOS and Android with no web version.',
      sourceIds: ['track-food'],
    },
    {
      title: 'A Basic plan with a lot in it',
      text: 'Its pages describe a Basic plan that includes the barcode scanner, the food database, vitamin and mineral tracking and device integrations, with Gold adding use without ads and more tools. Nutree is a subscription app without a separate basic tier, so if you want to begin with a broad starting plan, Cronometer offers that.',
      sourceIds: ['basic', 'gold'],
    },
    {
      title: 'More tools around the diary',
      text: 'Gold adds a fasting timer, custom biometrics for markers such as lab results, a macro scheduler with different targets for each day of the week, a recipe importer that builds a recipe from a web address, and items that repeat on a schedule. Nutree has no fasting tracker, and its pages do not describe the others.',
      sourceIds: ['gold'],
    },
    {
      title: 'Named devices and sensors',
      text: 'Its integrations page lists Apple Health, Health Connect and Samsung Health, plus devices from Fitbit, Garmin, Oura, WHOOP, Dexcom, Polar, Withings, Suunto and Keto Mojo. Nutree connects to Apple Health, Health Connect and a smartwatch, but its pages do not name those brands.',
      sourceIds: ['sync-devices'],
    },
  ],
  suits: {
    competitor: [
      'want detailed vitamin and mineral data and tools for filling nutrient gaps',
      'also log from a computer, not only from a phone',
      'use a fasting timer, a recipe importer or custom health markers',
      'connect devices such as Oura, WHOOP or Dexcom',
      'need Italian or Portuguese in the app',
    ],
    nutree: [
      'mostly log from a photo, a barcode, a sentence or your voice and edit the result afterwards',
      'want a weekly budget that rebalances the days you have left after a heavy day',
      'want targets built from your body and goal, plus meal suggestions with recipes',
      'want vitamins and minerals, water, workouts and an AI assistant in a phone app',
      'use the app in Vietnamese, Japanese or Chinese as well as English, Spanish, French or German',
    ],
  },
  faq: [
    {
      question: 'Is Nutree a good Cronometer alternative if I track micronutrients?',
      answer:
        'Both apps track vitamins and minerals. Cronometer’s pages describe more around them: nutrition scores, suggestions for filling a nutrient gap and named scientific food databases. Nutree’s pages say it tracks vitamins and minerals as well as calories and macros, but they do not describe those extras. If micronutrients are your main reason to track, start with Cronometer.',
    },
    {
      question: 'Does Cronometer log from a photo or by voice, and does Nutree?',
      answer:
        'Both do. Cronometer lists photo logging and voice logging under its paid Gold plan, and a barcode scanner and text search in Basic. Nutree logs from a photo, a barcode, a plain-text description or your voice, and the AI breaks a meal into ingredients you can edit. Cronometer’s pages do not describe describing a meal in plain text.',
    },
    {
      question: 'Does Cronometer work on the web, and does Nutree?',
      answer:
        'Cronometer’s pages say it is available on web, iOS and Android. Nutree is a phone app for iOS and Android and has no web version. If you want to log from a computer as well, that points to Cronometer.',
    },
    {
      question: 'How do Cronometer’s and Nutree’s calorie targets differ?',
      answer:
        'Cronometer’s Gold page describes a macro scheduler that sets different macro targets for each day of the week. Nutree plans with a weekly calorie budget: extra or unused calories are shared across the days still left, within daily limits, so one heavy day does not reset tomorrow to the original plan. Cronometer’s pages do not describe that kind of automatic rebalancing.',
    },
  ],
  trademark: 'Cronometer is a trademark of its owner. Nutree is not affiliated with or endorsed by Cronometer.',
};
