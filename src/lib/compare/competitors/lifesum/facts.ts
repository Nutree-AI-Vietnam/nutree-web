import type { CompetitorFacts } from '../../types';

/**
 * Lifesum, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence confirmed
 * (the quoted text is what the page said that day):
 *
 * - home (https://lifesum.com/): "Snap a photo for instant nutrition info, speak for hands-free
 *   tracking, type for detailed insights, scan barcodes for quick data, or use quick tracking" /
 *   "Our Meal Plans and Diets are suited for any lifestyle, such as Protein Weight Loss,
 *   Mediterranean, Fasting, Keto and more." / "Use the barcode scanner to get the nutritional
 *   information for millions of food items" / "Use our one-tap trackers for water, fruit, and
 *   vegetables ... Sync with your wearables like the Apple Watch or Samsung Galaxy Watch" /
 *   "earn points based on your food intake and activity".
 * - help-ai (https://help.lifesum.com/en/article/ai-tracking-how-does-it-work-15sw7rk/): "Type your
 *   meal to log it instantly / Or use the microphone for voice input", "Take a photo of your food /
 *   Scan a barcode", "Search Food: access the full Food Database", "AI Tracking is a Premium
 *   feature."
 * - help-food-db (https://help.lifesum.com/en/article/lifesums-food-database-1twvves/): the food
 *   database draws on USDA (US), MyNetDiary, UK Food Standards Agency (UK),
 *   Bundeslebensmittelschlüssel (Germany), Livsmedelverket (Sweden) and foods created by users;
 *   "Verified Food Items" carry a blue badge.
 * - help-apple-health (https://help.lifesum.com/en/article/how-to-connect-to-and-sync-with-apple-health-ios-eagtau/):
 *   import of exercise calories, steps, active calories, exercise time, workouts and weight; export
 *   of food calories, food nutrition, weight and water intake.
 * - help-health-connect (https://help.lifesum.com/en/article/how-to-connect-to-and-sync-with-health-connect-android-1ws4g93/):
 *   apps that sync to Lifesum through Health Connect include Samsung Health, Fitbit, Google Fit and
 *   Oura.
 * - app-store (https://apps.apple.com/us/app/lifesum-ai-calorie-counter/id286906691): seller
 *   "Lifesum AB"; "Macro tracking and adjustable goals for carbs, protein, and fat intake"; "Water
 *   tracker"; "Fruit, vegetable and fish tracker"; "Meal plans with grocery lists included";
 *   "Life Score test"; "Library of thousands of recipes"; "Create and save your favorite foods,
 *   recipes, meals, and exercises"; "Lifesum is free to download and use with limited features. For
 *   the full Lifesum experience, we offer ... Premium auto-renewing subscriptions."; the Languages
 *   list (CS DA NL EN FI FR DE IT NB PL PT RU ES SV); iPhone, iPad, Apple Watch, iMessage.
 * - google-play (https://play.google.com/store/apps/details?id=com.sillens.shapeupclub): developer
 *   "Lifesum"; "Intermittent fasting plans"; "Track and integrate with Wear OS ... The Wear OS app
 *   works independently"; "Connect your Lifesum account to Samsung Health or Health Connect".
 *
 * Left out because no official page we could open states it: vitamins and minerals (the home page
 * names sugars, fibre and saturated fats only), a weekly calorie budget that rebalances, and a web
 * app for tracking. The pages quote user, rating and food counts that differ from page to page; no
 * number is used.
 */
export const LIFESUM_FACTS: CompetitorFacts = {
  name: 'Lifesum',
  maker: { name: 'Lifesum AB', sourceIds: ['app-store', 'google-play'] },
  officialDomains: ['lifesum.com'],
  sources: [
    { id: 'home', title: 'Lifesum: home page', url: 'https://lifesum.com/', checked: '2026-12-03' },
    { id: 'help-ai', title: 'Lifesum help: AI Tracking, how does it work?', url: 'https://help.lifesum.com/en/article/ai-tracking-how-does-it-work-15sw7rk/', checked: '2026-12-03' },
    { id: 'help-food-db', title: 'Lifesum help: Lifesum’s food database', url: 'https://help.lifesum.com/en/article/lifesums-food-database-1twvves/', checked: '2026-12-03' },
    { id: 'help-apple-health', title: 'Lifesum help: connect to and sync with Apple Health', url: 'https://help.lifesum.com/en/article/how-to-connect-to-and-sync-with-apple-health-ios-eagtau/', checked: '2026-12-03' },
    { id: 'help-health-connect', title: 'Lifesum help: connect to and sync with Health Connect', url: 'https://help.lifesum.com/en/article/how-to-connect-to-and-sync-with-health-connect-android-1ws4g93/', checked: '2026-12-03' },
    { id: 'app-store', title: 'Lifesum: AI Calorie Counter, App Store listing', url: 'https://apps.apple.com/us/app/lifesum-ai-calorie-counter/id286906691', checked: '2026-12-03' },
    { id: 'google-play', title: 'Lifesum: AI Calorie Tracker, Google Play listing', url: 'https://play.google.com/store/apps/details?id=com.sillens.shapeupclub', checked: '2026-12-03' },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['home', 'help-ai'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['home', 'help-ai'] },
    textLogging: { status: 'yes', sourceIds: ['home', 'help-ai'], tier: 'paid' },
    voiceLogging: { status: 'yes', sourceIds: ['home', 'help-ai'], tier: 'paid' },
    foodSearch: { status: 'yes', sourceIds: ['help-food-db', 'help-ai'] },
    macros: { status: 'yes', sourceIds: ['app-store'] },
    micronutrients: { status: 'unknown', sourceIds: [] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['home', 'app-store'] },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store', 'help-apple-health'] },
    waterTracking: { status: 'yes', sourceIds: ['home', 'app-store'] },
    integrations: {
      status: 'yes',
      detail: 'Apple Health, Health Connect, Samsung Health, Wear OS',
      sourceIds: ['help-apple-health', 'help-health-connect', 'google-play'],
    },
    languages: {
      status: 'yes',
      detail: 'CS, DA, NL, EN, FI, FR, DE, IT, NB, PL, PT, RU, ES, SV',
      sourceIds: ['app-store'],
    },
  },
  extras: {
    intermittentFasting: { status: 'yes', sourceIds: ['home', 'google-play'] },
  },
  plan: { noCostTier: true, paidTiers: ['Premium'], sourceIds: ['app-store', 'google-play', 'help-ai'] },
};
