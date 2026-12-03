import type { CompetitorFacts } from '../../types';

/**
 * Cal AI, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence
 * confirmed (the quoted text is what the page said that day):
 *
 * - home (https://calai.app/): "Snap a photo, scan a barcode, or describe your meal and get instant
 *   calorie and nutrient info." / "Cal AI automatically calculates your calories, protein, carbs,
 *   and fat. You can also add your own foods and recipes." / "Cal AI integrates with your favorite
 *   fitness products. So you can track your calories, protein, carbs, fat AND exercises." / FAQ: "In
 *   CalAI, swipe right on the calories screen → tap 'Connect with Apple Health.'" and "Android /
 *   Google Fit: Make sure CalAI is connected to Google Fit in the app settings."
 * - app-store (https://apps.apple.com/us/app/cal-ai-calorie-tracker/id6480417616): seller "Viral
 *   Development LLC"; "1) Answer lifestyle questions to build your plan 2) Snap a photo of your meal
 *   3) Get your nutritional breakdown"; "We aren't another complicated diet app. We want to empower
 *   everyone to be confident in their bodies with minimal time spent"; "*FOOD SCANNING ANALYSIS
 *   RESULTS REQUIRE A SUBSCRIPTION"; information: iPhone, Apple Watch; the Languages list (EN AR AZ
 *   NL FR DE HI IT JA KO PT RO RU ZH ES).
 * - google-play (https://play.google.com/store/apps/details?id=com.viraldevelopment.calai):
 *   developer "Cal AI, Inc."; "Snap & Track: The food scanner captures everything in seconds.";
 *   "Macro Breakdowns"; "Food Memory: Your food diary remembers your frequent meals."; "In-app
 *   purchases".
 *
 * Left out because no official page we could open states it: voice logging, a food database
 * search, vitamins and minerals, water tracking, a weekly calorie budget, meal ideas and a web app.
 * The pages also quote accuracy, user and rating figures; none is used. The two stores name
 * different companies (the App Store seller and the Google Play developer), so the maker line
 * names both.
 */
export const CAL_AI_FACTS: CompetitorFacts = {
  name: 'Cal AI',
  maker: { name: 'Viral Development LLC (App Store); Cal AI, Inc. (Google Play)', sourceIds: ['app-store', 'google-play'] },
  officialDomains: ['calai.app'],
  sources: [
    { id: 'home', title: 'Cal AI: home page and questions and answers', url: 'https://calai.app/', checked: '2026-12-03' },
    {
      id: 'app-store',
      title: 'Cal AI: Calorie Tracker, App Store listing',
      url: 'https://apps.apple.com/us/app/cal-ai-calorie-tracker/id6480417616',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'Cal AI: Food Calorie Tracker, Google Play listing',
      url: 'https://play.google.com/store/apps/details?id=com.viraldevelopment.calai',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['home', 'app-store'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['home', 'google-play'] },
    textLogging: { status: 'yes', sourceIds: ['home'] },
    voiceLogging: { status: 'unknown', sourceIds: [] },
    foodSearch: { status: 'unknown', sourceIds: [] },
    macros: { status: 'yes', sourceIds: ['home', 'google-play'] },
    micronutrients: { status: 'unknown', sourceIds: [] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'unknown', sourceIds: [] },
    exerciseLogging: { status: 'yes', sourceIds: ['home'] },
    waterTracking: { status: 'unknown', sourceIds: [] },
    integrations: { status: 'yes', detail: 'Apple Health, Google Fit', sourceIds: ['home'] },
    languages: {
      status: 'yes',
      detail: 'EN, AR, AZ, NL, FR, DE, HI, IT, JA, KO, PT, RO, RU, ZH, ES',
      sourceIds: ['app-store'],
    },
  },
  extras: {},
  plan: { noCostTier: false, paidTiers: [], sourceIds: ['app-store', 'home'] },
};
