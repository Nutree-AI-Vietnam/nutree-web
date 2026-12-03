import type { CompetitorFacts } from '../../types';

/**
 * Yazio, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence confirmed
 * (the quoted text is what the page said that day):
 *
 * - home (https://www.yazio.com/en, and the German page https://www.yazio.com/de): "Your all-in-one
 *   food, fitness and fasting tracker" / "AI food tracking: Get instant calorie and nutrition info
 *   with AI photo tracking, or track manually or by barcode." / "Intermittent fasting: Keep fasting
 *   simple with built-in timers and flexible plans" / "Explore easy-to-track recipes tailored to
 *   your goals and preferences." / "Automatic tracking: Sync your fitness tracker to automatically
 *   track steps, activities and more."
 * - about (https://www.yazio.com/en/about-us): "Everyone can try Yazio for free and get to know the
 *   basics of healthy eating." / "Yazio's full potential, however, unfolds in our Pro version.
 *   With Yazio Pro, you'll have access to all exclusive features, including our ever-growing
 *   recipe database, a variety of fasting trackers and smart food ratings."
 * - contact (https://www.yazio.com/de/kontakt): "YAZIO GmbH, Kartäuserstr. 13a, 99084 Erfurt,
 *   Deutschland".
 * - app-store (https://apps.apple.com/us/app/ai-calorie-tracker-by-yazio/id946099227): seller
 *   "YAZIO GmbH"; "Calorie tracker with barcode scanner"; "Food database with ... searchable
 *   items"; "Calorie counter for analyzing macros and nutritional values"; "Meal planning, food
 *   tracker and personalized recipes"; "Integrated tracking for steps, workouts and symptoms";
 *   "Water tracker with reminders"; "Instant access with no signup required"; "Optional fasting
 *   tracker"; "Filters for low-carb, vegetarian and vegan options"; "Smart grocery list";
 *   "Step-by-step cooking mode"; Pro: "Sync with Fitbit, Garmin and more", "Enjoy an ad-free
 *   experience"; the Languages list (CS DA NL EN FI FR DE EL HU IT JA KO NB PL PT RU ZH ES SV TR);
 *   iPhone, iPad, Apple Watch.
 * - app-store-de (https://apps.apple.com/de/app/yazio-kalorien-z%C3%A4hler-di%C3%A4t/id946099227):
 *   the German listing of the same app; Pro: "Auswertung aller Nährstoffe inkl. Vitamine &
 *   Mineralstoffe", "Keine Werbung"; "Mit nur einem einfachen Foto erkennt unsere App deine
 *   Mahlzeit".
 * - google-play (https://play.google.com/store/apps/details?id=com.yazio.android): developer
 *   "Yazio"; "Water tracker with reminders"; "Support for 16:8 and 5:2 fasting plans"; "Sync with
 *   Health Connect, Garmin, Google Health, Polar and S-Health" (listed under Pro).
 *
 * Left out because no official page we could open states it, or because the pages disagree: voice
 * or free-text logging (not stated), a weekly calorie budget that rebalances, a web app (the help
 * centre blocked automated reading with a 403 Cloudflare check, so it was not used), and every
 * count: the home page, the App Store and Google Play give different recipe counts (3,000+, 2,900+,
 * 3,500+) and the pages also quote database, user and rating figures. No number is used.
 */
export const YAZIO_FACTS: CompetitorFacts = {
  name: 'Yazio',
  maker: { name: 'YAZIO GmbH', sourceIds: ['app-store', 'contact'] },
  officialDomains: ['yazio.com'],
  sources: [
    { id: 'home', title: 'Yazio: home page', url: 'https://www.yazio.com/en', checked: '2026-12-03' },
    { id: 'about', title: 'Yazio: about us', url: 'https://www.yazio.com/en/about-us', checked: '2026-12-03' },
    { id: 'contact', title: 'Yazio: Kontakt (company address)', url: 'https://www.yazio.com/de/kontakt', checked: '2026-12-03' },
    { id: 'app-store', title: 'AI Calorie Tracker by Yazio, App Store listing (US)', url: 'https://apps.apple.com/us/app/ai-calorie-tracker-by-yazio/id946099227', checked: '2026-12-03' },
    { id: 'app-store-de', title: 'Yazio: Kalorien Zähler & Diät, App Store listing (Germany)', url: 'https://apps.apple.com/de/app/yazio-kalorien-z%C3%A4hler-di%C3%A4t/id946099227', checked: '2026-12-03' },
    { id: 'google-play', title: 'Yazio: AI Calorie Tracker, Google Play listing', url: 'https://play.google.com/store/apps/details?id=com.yazio.android', checked: '2026-12-03' },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['home', 'app-store-de'] },
    barcodeScan: { status: 'yes', sourceIds: ['home', 'app-store'] },
    textLogging: { status: 'unknown', sourceIds: [] },
    voiceLogging: { status: 'unknown', sourceIds: [] },
    foodSearch: { status: 'yes', sourceIds: ['app-store'] },
    macros: { status: 'yes', sourceIds: ['app-store'] },
    micronutrients: { status: 'yes', sourceIds: ['app-store-de'], tier: 'paid' },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['home', 'app-store'] },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store'] },
    waterTracking: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    integrations: {
      status: 'yes',
      detail: 'Fitbit, Garmin, Health Connect, Polar, Samsung Health',
      sourceIds: ['app-store', 'google-play'],
      tier: 'paid',
    },
    languages: {
      status: 'yes',
      detail: 'CS, DA, NL, EN, FI, FR, DE, EL, HU, IT, JA, KO, NB, PL, PT, RU, ZH, ES, SV, TR',
      sourceIds: ['app-store'],
    },
  },
  extras: {
    intermittentFasting: { status: 'yes', sourceIds: ['home', 'app-store', 'google-play'] },
  },
  plan: { noCostTier: true, paidTiers: ['Pro'], sourceIds: ['about', 'app-store', 'google-play'] },
};
