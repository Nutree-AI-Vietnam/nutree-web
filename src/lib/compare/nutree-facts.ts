import type { ExtraFactKey, FactKey, NutreeFact } from './types';

/**
 * What Nutree really does, for the comparison pages. Built ONLY from what this repo already states
 * (`src/lib/translations.ts` English home, features and FAQ; `site-context.md`;
 * `docs/aso/store-listings.md`). Every fact names the file and the text it comes from. Anything the
 * repo does not state is `unknown` and the pages say "not stated"; never fill one in from memory or
 * from the live app. To change a fact, change the text it comes from first.
 */
const TRANSLATIONS = 'src/lib/translations.ts';
const STORE_LISTINGS = 'docs/aso/store-listings.md';
const SITE_CONTEXT = 'site-context.md';

const LOG_SOURCE = `${TRANSLATIONS}, en.faq "How do I log a meal?": "You can log a meal by taking a photo, scanning a barcode, or describing your meal in plain text. The AI decomposes ingredients and calculates macros automatically."`;

function notStated(what: string): NutreeFact {
  return {
    status: 'unknown',
    source: `Not stated in ${TRANSLATIONS}, ${SITE_CONTEXT} or ${STORE_LISTINGS}: ${what}.`,
  };
}

export const NUTREE_FACTS: Record<FactKey, NutreeFact> = {
  platforms: {
    status: 'yes',
    detail: 'iOS, Android',
    source: `${TRANSLATIONS}, en.faq "How do I cancel my subscription?": "iOS: Settings → Apple ID → Subscriptions → Nutree → Cancel … Android: Google Play → Profile → Payments & subscriptions → Subscriptions → Nutree → Cancel"; ${STORE_LISTINGS}: listing text for App Store Connect and Google Play Console. A web app is not stated.`,
  },
  photoLogging: { status: 'yes', source: LOG_SOURCE },
  barcodeScan: { status: 'yes', source: LOG_SOURCE },
  textLogging: { status: 'yes', source: LOG_SOURCE },
  voiceLogging: notStated('logging a meal by voice'),
  foodSearch: notStated('searching a food database by name'),
  macros: {
    status: 'yes',
    source: `${STORE_LISTINGS}, Español description: "Obtén el desglose de calorías, proteína, carbohidratos, grasa y fibra" (translation of the live English description); ${TRANSLATIONS}, en.howItWorks step 2: "AI breaks down macros and rebalances your weekly budget automatically".`,
  },
  micronutrients: notStated('vitamins, minerals or other micronutrients (only calories, protein, carbohydrates, fat and fibre are named)'),
  weeklyBudget: {
    status: 'yes',
    source: `${TRANSLATIONS}, en.features item "Adaptive Daily Targets": "Nutree uses a weekly calorie budget. Leftover or extra calories are shared across remaining days — tomorrow does not reset to your original daily plan."`,
  },
  mealIdeas: {
    status: 'yes',
    source: `${TRANSLATIONS}, en.features item "Daily Meal Guidance": "Personalized meals with exact portions and step-by-step recipes tailored to your goals."`,
  },
  exerciseLogging: notStated('logging workouts or steps'),
  waterTracking: notStated('water or hydration tracking in the app'),
  integrations: notStated('Apple Health, Health Connect, wearables or other app and device connections'),
  languages: {
    status: 'yes',
    detail: 'EN, VI, ES, FR, DE, JA, ZH',
    source: `${TRANSLATIONS}, en.faq "What languages does Nutree support?": "The Nutree app supports seven languages: English, Vietnamese, Spanish, French, German, Japanese, and Simplified Chinese."`,
  },
};

export const NUTREE_EXTRA_FACTS: Record<ExtraFactKey, NutreeFact> = {
  aiCoach: notStated('a chat or coach feature'),
  medicationTracking: notStated('medication tracking'),
  intermittentFasting: notStated('a fasting tracker'),
  adaptiveTargets: {
    status: 'yes',
    source: `${TRANSLATIONS}, en.faq "How does Nutree adjust when my day changes?": "Automatically. Unused or extra calories are split across the days still left this week, with daily swing caps. The original daily plan is the baseline, not a next-day reset."; en.comparison: "Protein stays fixed; carbs and fat move."`,
  },
  ingredientBreakdown: {
    status: 'yes',
    source: `${TRANSLATIONS}, en.faq "How accurate is the AI meal scan?": "The AI analyzes each ingredient separately for high accuracy. You can always review and edit the results after scanning."`,
  },
  editAfterLogging: {
    status: 'yes',
    source: `${TRANSLATIONS}, en.faq "Can I edit a meal after scanning?": "Yes. Tap any logged meal to edit ingredients, adjust portions, or add missing items."`,
  },
  goalBasedTargets: {
    status: 'yes',
    source: `${TRANSLATIONS}, en.features item "Science-Based Goals": "Cut, bulk, or recomp — weight-based macros (g/kg) with TDEE personalized to your body."`,
  },
};

/**
 * Nutree's plan model: a paid app sold by subscription, no specific price ever stated.
 * The pages say this in words and send the reader to the store listings for current prices.
 */
export const NUTREE_PLAN = {
  model: 'subscription',
  source: `${SITE_CONTEXT} section 2: "Nutree, a paid mobile app. There is no free tier." and "We sell at several price variants. Never state a specific price in content."; ${STORE_LISTINGS}, Español description: "Todas las funciones descritas arriba requieren una suscripción a Nutree con renovación automática. Los planes y los precios se muestran en la app antes de comprar."; ${TRANSLATIONS}, en.faq "Does Nutree have a free plan?": "Nutree is available through personalized Premium plans. Your price and billing terms are shown before you subscribe."`,
} as const;
