import type { CompetitorFacts } from '../../types';

/**
 * MyFitnessPal, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence
 * confirmed (the quoted text is what the page said that day):
 *
 * - home (https://www.myfitnesspal.com/): "Meal Scan uses your camera to recognize everything on
 *   your plate—then logs calories, macros, and portions in a flash." / "Voice Log lets you simply
 *   tell the app what you ate." / "Barcode Scan gives you fast, accurate nutrition info on packaged
 *   foods" / "Compatible with 40+ apps and devices" / "We're a macro tracking app, a micronutrient
 *   tracking app, and a water tracking app — all in one!" / "Free members can do a simple food
 *   search from their app's home screen. Premium members have access to other time-saving tools"
 *   / "Is MyFitnessPal a free calorie tracker app? Yes!" / "Unlock MyFitnessPal's best tools (like
 *   Barcode Scan, Intermittent Fasting, and Custom Macro Goals)."
 * - premium (https://www.myfitnesspal.com/premium): "MyFitnessPal Premium comes with several
 *   logging tools you can’t get in the basic free version." / "Barcode Scan and Meal Scan let you
 *   skip the manual food search" / "With our newest tool, Voice Log, you can describe your meal out
 *   loud" / "Connect to Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit, Health Connect,
 *   smart scales, and many more."
 * - app-store (https://apps.apple.com/us/app/myfitnesspal-calorie-counter/id341232718): seller
 *   "MyFitnessPal, Inc."; "Your personal AI Coach delivers nutrition insights tailored to your
 *   goals, habits, & logging history"; "Log how you feel on your GLP-1 medications"; "Log workouts
 *   & steps with our workout tracker"; "Stay hydrated with the built-in water tracker"; "Save
 *   healthy meals & recipes"; "Meal planner to help you hit your nutrition & macro targets";
 *   "PREMIUM ■ Faster calorie counting with barcode scan, meal scan & voice logging"; "PREMIUM
 *   PLUS ■ All Premium features, plus full nutrition-focused meal planning"; "Download the app &
 *   start your free Premium trial"; the Languages list (DA NL EN FR DE ID IT JA KO MS NB PL PT RU
 *   ZH ES SV TR); available for iPhone.
 * - google-play (https://play.google.com/store/apps/details?id=com.myfitnesspal.android): developer
 *   "MyFitnessPal, Inc."; "Activity Tracker – Add workouts and steps with the integrated fitness
 *   tracker"; "Make sure you’re staying hydrated with our water tracker"; "Premium ■ Reach your
 *   goals with barcode scan, meal scan, and voice logging"; "Connect 40+ Apps & Devices".
 *
 * Left out because no official page we could open states it: a web app (the help centre blocked
 * automated reading with a 403), whether text entry is a separate logging method, a weekly or
 * rebalancing calorie budget, and Apple Health by name (the Premium page names Apple Watch and
 * Health Connect, not Apple Health). The pages also quote database and member counts that differ
 * from page to page; no number is used.
 */
export const MYFITNESSPAL_FACTS: CompetitorFacts = {
  name: 'MyFitnessPal',
  maker: { name: 'MyFitnessPal, Inc.', sourceIds: ['app-store', 'google-play'] },
  officialDomains: ['myfitnesspal.com'],
  sources: [
    {
      id: 'home',
      title: 'MyFitnessPal: home page and questions and answers',
      url: 'https://www.myfitnesspal.com/',
      checked: '2026-12-03',
    },
    {
      id: 'premium',
      title: 'MyFitnessPal Premium',
      url: 'https://www.myfitnesspal.com/premium',
      checked: '2026-12-03',
    },
    {
      id: 'app-store',
      title: 'MyFitnessPal: Calorie Counter, App Store listing',
      url: 'https://apps.apple.com/us/app/myfitnesspal-calorie-counter/id341232718',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'MyFitnessPal: Calorie Counter, Google Play listing',
      url: 'https://play.google.com/store/apps/details?id=com.myfitnesspal.android',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['home', 'app-store'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['home', 'premium'], tier: 'paid' },
    textLogging: { status: 'unknown', sourceIds: [] },
    voiceLogging: { status: 'yes', sourceIds: ['home', 'premium'], tier: 'paid' },
    foodSearch: { status: 'yes', sourceIds: ['home'], tier: 'no-cost' },
    macros: { status: 'yes', sourceIds: ['home', 'app-store'] },
    micronutrients: { status: 'yes', sourceIds: ['home'] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['app-store'] },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    waterTracking: { status: 'yes', sourceIds: ['home', 'app-store'] },
    integrations: {
      status: 'yes',
      detail: 'Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit, Health Connect',
      sourceIds: ['premium'],
    },
    fasting: { status: 'yes', sourceIds: ['home'], tier: 'paid' },
    languages: {
      status: 'yes',
      detail: 'DA, NL, EN, FR, DE, ID, IT, JA, KO, MS, NB, PL, PT, RU, ZH, ES, SV, TR',
      sourceIds: ['app-store'],
    },
  },
  extras: {
    aiCoach: { status: 'yes', sourceIds: ['home', 'app-store'] },
    medicationTracking: { status: 'yes', sourceIds: ['home', 'app-store'] },
    intermittentFasting: { status: 'yes', sourceIds: ['home'], tier: 'paid' },
  },
  plan: { noCostTier: true, paidTiers: ['Premium', 'Premium Plus'], sourceIds: ['home', 'premium', 'app-store'] },
};
