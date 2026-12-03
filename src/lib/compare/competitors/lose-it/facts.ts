import type { CompetitorFacts } from '../../types';

/**
 * Lose It!, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence
 * confirmed (the quoted text is what the page said that day):
 *
 * - how-it-works (https://www.loseit.com/how-it-works/): the plans are called "Lose It! Basic" and
 *   "Lose It! Premium"; "Connect Apple Health and Google Fit for easy exercise tracking, or log
 *   your exercise directly in the app."; "Add your friends and join groups to work together toward
 *   your goals in the community tab."; "Track your macronutrients, water intake, blood pressure,
 *   measurements, and more."; "Sync the Lose It! App with your fitness trackers or scale"; "Access
 *   and log items from our database ... personalized search rankings based on your logging history
 *   and offline search."
 * - home (https://www.loseit.com/): "Say It. Snap It. Scan It."; "Water Tracking"; "Macro Tracking";
 *   "Device Integration: Connect Apple Health and Google Fit for easy exercise tracking."
 * - app-store (https://apps.apple.com/us/app/lose-it-calorie-counter/id297368629): seller "FitNow,
 *   Inc."; "LOSE IT! FREE BASIC FEATURES: Calorie Tracking, Weight Loss Plan, Community Support";
 *   "PREMIUM PLAN FEATURES: Photo Meal Logging, AI Voice, Barcode Scanner, Advanced Tracking
 *   (macronutrients, vitamins, minerals, blood pressure, glucose, cholesterol, body measurements,
 *   sleep cycles), Intermittent Fasting, Meal Planning & Targets, Fitness App Syncs (Fitbit, Garmin,
 *   Withings scales, Google Fit, Healthkit)"; "NEW—GLP-1 SUPPORT: Log your medication"; "personalized
 *   daily calorie budget"; "calorie schedule that lets you plan to eat more on the weekends"; Languages EN FR DE JA KO PL PT ZH ES; iPhone, iPad, Apple Watch.
 * - google-play (https://play.google.com/store/apps/details?id=com.fitnow.loseit): developer
 *   "FitNow, Inc."; the same Basic and Premium lists; "NEW—GLP-1 TRACKER".
 *
 * Left out because no official page we could open states it without contradicting another: the size
 * of the food database (32, 50 and 56 million appear on different pages) and the user and rating
 * figures. Also left out: a weekly calorie budget, describing a meal in free text, and a web app
 * (the pages say "Get Started on Mobile" and "Log In" but do not name a web app). The help centre
 * blocked automated reading with a 403.
 */
export const LOSE_IT_FACTS: CompetitorFacts = {
  name: 'Lose It!',
  maker: { name: 'FitNow, Inc.', sourceIds: ['app-store', 'google-play'] },
  officialDomains: ['loseit.com'],
  sources: [
    { id: 'home', title: 'Lose It!: home page', url: 'https://www.loseit.com/', checked: '2026-12-03' },
    { id: 'how-it-works', title: 'Lose It!: how it works, Basic and Premium', url: 'https://www.loseit.com/how-it-works/', checked: '2026-12-03' },
    {
      id: 'app-store',
      title: 'Lose It! – Calorie Counter, App Store listing',
      url: 'https://apps.apple.com/us/app/lose-it-calorie-counter/id297368629',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'Calorie Counter by Lose It!, Google Play listing',
      url: 'https://play.google.com/store/apps/details?id=com.fitnow.loseit',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['app-store', 'google-play'], tier: 'paid' },
    textLogging: { status: 'unknown', sourceIds: [] },
    voiceLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'], tier: 'paid' },
    foodSearch: { status: 'yes', sourceIds: ['how-it-works'] },
    macros: { status: 'yes', sourceIds: ['home', 'app-store'], tier: 'paid' },
    micronutrients: { status: 'yes', sourceIds: ['app-store', 'google-play'], tier: 'paid' },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'unknown', sourceIds: [] },
    exerciseLogging: { status: 'yes', sourceIds: ['how-it-works', 'app-store'] },
    waterTracking: { status: 'yes', sourceIds: ['home', 'how-it-works'] },
    integrations: {
      status: 'yes',
      detail: 'Apple Health, Google Fit, Fitbit, Garmin, Withings scales',
      sourceIds: ['app-store', 'how-it-works'],
    },
    languages: { status: 'yes', detail: 'EN, FR, DE, JA, KO, PL, PT, ZH, ES', sourceIds: ['app-store'] },
  },
  extras: {
    medicationTracking: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    intermittentFasting: { status: 'yes', sourceIds: ['app-store', 'google-play'], tier: 'paid' },
  },
  plan: { noCostTier: true, paidTiers: ['Premium'], sourceIds: ['app-store', 'how-it-works', 'google-play'] },
};
