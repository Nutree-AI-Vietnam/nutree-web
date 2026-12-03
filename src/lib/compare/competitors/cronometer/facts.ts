import type { CompetitorFacts } from '../../types';

/**
 * Cronometer, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence
 * confirmed (the quoted text is what the page said that day):
 *
 * - track-food (https://cronometer.com/features/track-food.html): "Four easy ways to log your
 *   meals. Snap a photo / Voice control / Start typing: Use our classic text search to find food /
 *   Scan it: Scan the barcode of any product - for free!"; "Vitamin & mineral tracker: Go beyond the
 *   basics and track your vitamin and mineral intake"; "Water tracker: ... track your drinking water
 *   as well as the water included in the foods you eat."; "Available on Web, iOS, and Android".
 * - gold (https://cronometer.com/gold/): Gold features "Photo Log", "Voice Log", "Crono Coach:
 *   Cronometer's in-app assistant", "Recipe Importer", "Repeat Items", "Macro Scheduler: Set
 *   different macro targets for each day of the week", "Fasting Timer", "Oracle Nutrient Search:
 *   Missing magnesium in your diet? ... suggest foods that are good sources of specific nutrients",
 *   "Custom Biometrics", "Nutrition Scores"; the plans are "Basic" and "Gold".
 * - basic (https://cronometer.com/features/free-nutrition-tracking-app.html): "Everything you need
 *   to track your food, track your macros and track your vitamins and minerals is included in a
 *   Cronometer Basic account, which is completely free of charge."; "All apps and device
 *   integrations are included in the free version, with the exception of our ChatGPT plugin."
 * - sync-devices (https://cronometer.com/features/sync-devices.html): "Sync with Apple Health";
 *   "Sync with Health Connect or Samsung Health"; devices "Apple Watch, FitBit, Garmin, WHOOP, OURA,
 *   Dexcom, Polar, Withings, Suunto, Keto Mojo".
 * - exercise (https://cronometer.com/features/track-exercises-and-biometrics.html): "you can easily
 *   track your physical activity"; weight, heart rate and "a limitless range of health metrics like
 *   body measurements, mental health and lab work" (custom biometrics are Gold).
 * - photo-voice (https://cronometer.com/features/photo-voice-logging.html): the nutrition data
 *   "continues to come from" named sources, among them the Nutrition Coordinating Center Food &
 *   Nutrient Database, the USDA database, the Canadian Nutrient File and Nutritionix.
 * - app-store (https://apps.apple.com/us/app/cronometer-calorie-counter/id1145935738): seller
 *   "Cronometer Software Inc"; "Track calories, macros, fasting, and 95+ vitamins and minerals";
 *   "Photo & Voice Logging"; "Upgrade to Cronometer Gold"; Languages EN FR DE IT PT ES; iPhone,
 *   iPad, Apple Watch.
 * - google-play (https://play.google.com/store/apps/details?id=com.cronometer.android.gold):
 *   developer "Cronometer Software Inc."; "Sync with Health Connect and Wear OS".
 *
 * Left out: the number of nutrients and of foods (the site says "up to 95" and "over 1 million", the
 * stores say "95+" and "1.1 million", so neither is used), any accuracy wording, the user and rating
 * figures, describing a meal in free text, a weekly calorie budget and meal suggestions with recipes
 * (the pages describe Food Suggestions and Oracle nutrient search, which are different things).
 */
export const CRONOMETER_FACTS: CompetitorFacts = {
  name: 'Cronometer',
  maker: { name: 'Cronometer Software Inc.', sourceIds: ['app-store', 'google-play'] },
  officialDomains: ['cronometer.com'],
  sources: [
    { id: 'home', title: 'Cronometer: home page', url: 'https://cronometer.com/', checked: '2026-12-03' },
    { id: 'track-food', title: 'Cronometer: track food', url: 'https://cronometer.com/features/track-food.html', checked: '2026-12-03' },
    { id: 'basic', title: 'Cronometer: what a Basic account includes', url: 'https://cronometer.com/features/free-nutrition-tracking-app.html', checked: '2026-12-03' },
    { id: 'gold', title: 'Cronometer Gold', url: 'https://cronometer.com/gold/', checked: '2026-12-03' },
    { id: 'sync-devices', title: 'Cronometer: integrations and devices', url: 'https://cronometer.com/features/sync-devices.html', checked: '2026-12-03' },
    { id: 'exercise', title: 'Cronometer: exercise and health metrics', url: 'https://cronometer.com/features/track-exercises-and-biometrics.html', checked: '2026-12-03' },
    { id: 'photo-voice', title: 'Cronometer: photo and voice logging and data sources', url: 'https://cronometer.com/features/photo-voice-logging.html', checked: '2026-12-03' },
    {
      id: 'app-store',
      title: 'Cronometer: Calorie Counter, App Store listing',
      url: 'https://apps.apple.com/us/app/cronometer-calorie-counter/id1145935738',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'Cronometer: Calorie Counter, Google Play listing',
      url: 'https://play.google.com/store/apps/details?id=com.cronometer.android.gold',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'Web, iOS, Android', sourceIds: ['track-food'] },
    photoLogging: { status: 'yes', sourceIds: ['gold', 'track-food'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['track-food', 'basic'], tier: 'no-cost' },
    textLogging: { status: 'unknown', sourceIds: [] },
    voiceLogging: { status: 'yes', sourceIds: ['gold', 'track-food'], tier: 'paid' },
    foodSearch: { status: 'yes', sourceIds: ['track-food', 'basic'], tier: 'no-cost' },
    macros: { status: 'yes', sourceIds: ['track-food', 'basic'], tier: 'no-cost' },
    micronutrients: { status: 'yes', sourceIds: ['track-food', 'basic'], tier: 'no-cost' },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'unknown', sourceIds: [] },
    exerciseLogging: { status: 'yes', sourceIds: ['exercise', 'basic'], tier: 'no-cost' },
    waterTracking: { status: 'yes', sourceIds: ['track-food'] },
    integrations: {
      status: 'yes',
      detail: 'Apple Health, Health Connect, Samsung Health, Fitbit, Garmin, Oura, WHOOP, Withings',
      sourceIds: ['sync-devices', 'basic'],
      tier: 'no-cost',
    },
    languages: { status: 'yes', detail: 'EN, FR, DE, IT, PT, ES', sourceIds: ['app-store'] },
  },
  extras: {
    aiCoach: { status: 'yes', sourceIds: ['gold'], tier: 'paid' },
    intermittentFasting: { status: 'yes', sourceIds: ['gold', 'app-store'], tier: 'paid' },
  },
  plan: { noCostTier: true, paidTiers: ['Gold'], sourceIds: ['basic', 'gold', 'app-store'] },
};
