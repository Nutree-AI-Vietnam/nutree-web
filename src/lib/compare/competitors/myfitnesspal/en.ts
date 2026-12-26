import type { ComparePageCopy } from '../../types';

export const MYFITNESSPAL_EN: ComparePageCopy = {
  metaTitle: 'MyFitnessPal alternative: how Nutree compares (2026)',
  metaDescription:
    'MyFitnessPal alternative: compare photo logging, macro tracking, weekly budget and plans with Nutree, and see where MyFitnessPal is stronger.',
  h1: 'MyFitnessPal alternative: how Nutree compares',
  intro:
    'Looking for a MyFitnessPal alternative, or just weighing it against another app? This page sets MyFitnessPal next to Nutree, an AI nutrition app, using each app’s own pages, and says plainly where MyFitnessPal is the stronger choice.',
  answer: [
    "If you need a fasting tracker, GLP-1 medication logging, or named Fitbit, Garmin, Samsung Health, Google Fit or smart-scale connections, MyFitnessPal is the stronger fit. Nutree uses one paid subscription for photo, barcode, voice and text logging with editable ingredients, plus a weekly calorie budget that rebalances leftover days. MyFitnessPal lists barcode scan, meal scan and voice logging under Premium.",
    "The two apps overlap a lot: both log by photo, barcode and voice, search a food database, track micronutrients, workouts, steps and water, and connect to health apps and watches. If what tips it for you is a weekly calorie budget that spreads a heavy day across the days you have left, targets built from your body and goal, and meal suggestions with recipes, Nutree may suit you."
  ],
  competitorPlanCell: 'Has a free tier; paid plans called Premium and Premium Plus',
  competitorPlan:
    'MyFitnessPal’s own pages describe a free tier with a basic set of tools and paid plans named Premium and Premium Plus. On those pages, barcode scan, meal scan and voice logging are listed under Premium.',
  strongerIntro:
    'These points come from MyFitnessPal’s own pages, and they are real strengths. Whether they matter depends on what you want to track.',
  stronger: [
    {
      "title": "A free tier to start with",
      "text": "MyFitnessPal’s own pages say it is a free calorie tracker app, with a basic free version and paid plans named Premium and Premium Plus. You can begin with its basic tools without subscribing; Nutree is a paid subscription app.",
      "sourceIds": [
        "home",
        "premium"
      ],
      "competitorPlan": true
    },
    {
      "title": "Named connections beyond Apple Health and a smartwatch",
      "text": "Both apps connect to health platforms and watches. MyFitnessPal’s Premium page goes further and names Fitbit, Garmin, Samsung Health, Google Fit and smart scales, among many others. If you use one of those brands, check both store listings before you choose.",
      "sourceIds": [
        "premium"
      ]
    },
    {
      "title": "An intermittent-fasting tracker",
      "text": "MyFitnessPal’s site lists Intermittent Fasting among its Premium tools, so you can follow a fasting routine next to your food log. Nutree has no fasting tracker.",
      "sourceIds": [
        "home"
      ]
    },
    {
      "title": "Logging for GLP-1 medication",
      "text": "Its pages describe logging doses and side effects alongside nutrition, and medication reminders, for people on GLP-1 medication. Nutree’s pages do not state medication logging. Questions about the medication itself are for whoever prescribed it.",
      "sourceIds": [
        "home",
        "app-store"
      ]
    },
    {
      "title": "Restaurant menu items and your own recipes in the food search",
      "text": "Its pages describe a food database that includes menu items from restaurant brands and recipes you save yourself, so you can log them by search. Both apps can search a food database by name; this is about what MyFitnessPal’s pages say its database holds.",
      "sourceIds": [
        "home",
        "app-store"
      ]
    },
    {
      "title": "More app languages",
      "text": "Its App Store listing names languages Nutree does not list, such as Italian, Portuguese, Polish, Danish, Dutch, Norwegian, Swedish and Turkish. Vietnamese is not among them.",
      "sourceIds": [
        "app-store"
      ]
    }
  ],
  suits: {
    "competitor": [
      "want a fasting tracker or GLP-1 medication logging in the same app",
      "use Fitbit, Garmin, Samsung Health, Google Fit or a smart scale and want it connected",
      "need a language that Nutree does not list",
      "like to begin with the basic tools and add a paid plan later"
    ],
    "nutree": [
      "mostly log from a photo, a barcode, your voice or a sentence and edit the result afterwards",
      "want a weekly budget that rebalances the days you have left after a heavy day",
      "want targets built from your body and goal, plus meal suggestions with recipes and an AI assistant to chat with",
      "use the app in Vietnamese, Spanish, French, German, Japanese or Chinese as well as English",
      "are fine with a paid subscription app that runs on your phone only"
    ]
  },
  faq: [
    {
      question: 'Is there an app like MyFitnessPal that logs from a photo?',
      answer:
        "Yes, more than one. Nutree logs a meal from a photo, a barcode, your voice or a plain-text description, and the AI breaks the meal into ingredients and macros. MyFitnessPal also has a camera-based Meal Scan, which its pages list under Premium. The table above shows how the two compare on the rest.",
    },
    {
      question: "Does Nutree connect to Apple Health or fitness devices?",
      answer:
        "Yes. Nutree syncs with Apple Health, connects to Health Connect on Android and connects to a smartwatch. MyFitnessPal’s Premium page names more brands: Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit, Health Connect and smart scales. If you rely on one specific device or app, check each store listing first.",
    },
    {
      question: 'How is a weekly calorie budget different from a daily goal?',
      answer:
        'A daily goal gives each day its own number. Nutree’s budget is for the week: extra or unused calories are shared across the days still left, within daily limits, so one heavy day does not reset tomorrow to the original plan. MyFitnessPal’s pages do not describe a weekly rebalancing budget. That says nothing about the app beyond what its pages state.',
    },
    {
      question: 'Which languages do the two apps support?',
      answer:
        'Nutree runs in 16 languages: English, Vietnamese, Spanish, French, German, Japanese, Simplified Chinese, Traditional Chinese, Korean, Thai, Indonesian, Malay, Russian, Khmer, Burmese and Arabic. MyFitnessPal’s App Store listing names English, Spanish, French, German, Japanese, Chinese, Korean and Indonesian but not Vietnamese, plus others such as Italian, Portuguese, Polish, Danish, Dutch, Norwegian, Swedish and Turkish.',
    },
  ],
  trademark: 'MyFitnessPal is a trademark of its owner. Nutree is not affiliated with or endorsed by MyFitnessPal.',
};
