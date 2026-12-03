import type { CompetitorFacts } from '../../types';

/**
 * MacroFactor, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence
 * confirmed (the quoted text is what the page said that day):
 *
 * - nutrition (https://macrofactor.com/macrofactor/): "MacroFactor finds your true caloric burn and
 *   auto-adjusts your macro plan every week." / "AI calorie tracking: Simply snap a photo or
 *   describe your meal" / "Scan barcodes and nutrition labels" / "Search with a verified food
 *   database" / "Create recipes in seconds: Paste a link, snap a photo from a cookbook, or build from
 *   scratch" / "Track micros for health: Track vitamins, set custom targets, and dive into
 *   analytics" / "Coached, Collaborative, and Manual modes" / "Low-carb, keto, carb-focused, and
 *   balanced diet plans" / "Set different macros for different days" / "Speech-to-text food
 *   logging" / "Dynamic weekly adjustments" / "Adherence neutral" / "Weight trend" / "Nutrient timing
 *   insights" / "Integrations with Apple Health and Google Fit" / "Period tracking", "Habit tracking",
 *   "Body measurement tracking", "Progress photo tracking", "Step tracking" / "No ads", "Export your
 *   data any time" / "Download on the App Store or Google Play" / FAQ "Is there a free version? No,
 *   there isn't ... We do also offer a free trial" / FAQ "Can I use MacroFactor on my
 *   desktop/computer? Not right now" / FAQ "Does MacroFactor integrate with smart watches and
 *   activity trackers? Currently, we don't pull data from smart watches or activity trackers".
 * - expenditure (https://macrofactor.com/expenditure-modifiers/): "The expenditure modifier is an
 *   optional add-on ... This update adds step-informed data and goal-based adjustments".
 * - app-store (https://apps.apple.com/us/app/macrofactor-macro-tracker/id1553503471): seller
 *   "Stronger By Science Technologies LLC"; "Adaptive nutrition coach: smart algorithms personalize
 *   your calorie and macro intake targets ... weekly check-ins keep you on track"; "log food by AI
 *   photo, meal description, speech-to-text, barcode scanner, or nutrition label scanner";
 *   "covers macros and micronutrients"; "Choose Coached, Collaborative, or Manual mode"; "The
 *   algorithm is adherence neutral"; iPhone, iPad, Apple Watch; languages EN DE JA (also read
 *   through the iTunes lookup API, which returns the same listing text).
 * - google-play (https://play.google.com/store/apps/details?id=com.sbs.diet): developer "Stronger By
 *   Science Technologies LLC"; the same capability text; "no free tier" after a trial.
 *
 * Left out because the pages do not state it, or state it only in part: a weekly calorie budget that
 * rebalances across days (the app adjusts the next week's targets from the weight trend instead),
 * meal suggestions or meal planning, water tracking, workout logging in the nutrition app (workouts
 * are a separate "MacroFactor Workouts" app; only step tracking is listed), a fasting timer (only
 * "support for fasting days" in a macro plan), and smartwatch connections (the page says it does not
 * pull watch data). The pages also quote database, user and rating figures; no number is used.
 */
export const MACROFACTOR_FACTS: CompetitorFacts = {
  name: 'MacroFactor',
  maker: { name: 'Stronger By Science Technologies LLC', sourceIds: ['app-store', 'google-play'] },
  officialDomains: ['macrofactor.com', 'macrofactorapp.com'],
  sources: [
    { id: 'nutrition', title: 'MacroFactor Nutrition: app page and questions and answers', url: 'https://macrofactor.com/macrofactor/', checked: '2026-12-03' },
    { id: 'expenditure', title: 'MacroFactor: an examination of the expenditure modifiers', url: 'https://macrofactor.com/expenditure-modifiers/', checked: '2026-12-03' },
    { id: 'app-store', title: 'MacroFactor: Macro Tracker, App Store listing', url: 'https://apps.apple.com/us/app/macrofactor-macro-tracker/id1553503471', checked: '2026-12-03' },
    { id: 'google-play', title: 'MacroFactor: Macro Tracker, Google Play listing', url: 'https://play.google.com/store/apps/details?id=com.sbs.diet', checked: '2026-12-03' },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['nutrition', 'app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['nutrition', 'app-store'] },
    barcodeScan: { status: 'yes', sourceIds: ['nutrition', 'app-store'] },
    textLogging: { status: 'yes', sourceIds: ['nutrition', 'app-store'] },
    voiceLogging: { status: 'yes', sourceIds: ['nutrition', 'app-store'] },
    foodSearch: { status: 'yes', sourceIds: ['nutrition'] },
    macros: { status: 'yes', sourceIds: ['nutrition', 'app-store'] },
    micronutrients: { status: 'yes', sourceIds: ['nutrition', 'app-store'] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'unknown', sourceIds: [] },
    exerciseLogging: { status: 'unknown', sourceIds: [] },
    waterTracking: { status: 'unknown', sourceIds: [] },
    integrations: { status: 'yes', detail: 'Apple Health, Google Fit', sourceIds: ['nutrition'] },
    languages: { status: 'yes', detail: 'EN, DE, JA', sourceIds: ['app-store'] },
  },
  extras: {
    adaptiveTargets: { status: 'yes', sourceIds: ['nutrition', 'expenditure', 'app-store'] },
  },
  plan: { noCostTier: false, paidTiers: [], sourceIds: ['nutrition', 'google-play'] },
};
