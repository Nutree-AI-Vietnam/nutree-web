import type { CompetitorFacts } from '../../types';

/**
 * Welmi, from its OWN pages only (checked 2026-12-26):
 *
 * - home (https://welmi.ai/): official website of Welmi by T-Shaped Apps Ltd, describing AI photo
 *   food scanning, voice meal logging, barcode scanning, macro breakdowns, personalized daily
 *   calorie targets, intermittent fasting, water and step tracking, and meal plans.
 * - app-store (https://apps.apple.com/us/app/welmi-calorie-counter-diet/id6741707862):
 *   "Welmi - Calorie Counter & Diet", seller "T-SHAPED APPS LTD"; AI food scanner, voice and
 *   barcode logging, calorie & macro targets, intermittent fasting tracker, water & step tracking,
 *   Apple Health sync, meal plans and recipes; subscription required for core AI analysis.
 *
 * Left out because no official page we checked states it: a weekly calorie budget that rebalances
 * remaining days, Vietnamese dish coverage, or a standalone web calorie calculator suite.
 */
export const WELMI_FACTS: CompetitorFacts = {
  name: 'Welmi',
  maker: { name: 'T-Shaped Apps Ltd', sourceIds: ['app-store', 'home'] },
  officialDomains: ['welmi.ai'],
  sources: [
    { id: 'home', title: 'Welmi: official website', url: 'https://welmi.ai/', checked: '2026-12-26' },
    {
      id: 'app-store',
      title: 'Welmi - Calorie Counter & Diet, App Store listing',
      url: 'https://apps.apple.com/us/app/welmi-calorie-counter-diet/id6741707862',
      checked: '2026-12-26',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'home'] },
    photoLogging: { status: 'yes', sourceIds: ['home', 'app-store'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['home', 'app-store'] },
    textLogging: { status: 'yes', sourceIds: ['home'] },
    voiceLogging: { status: 'yes', sourceIds: ['home', 'app-store'] },
    foodSearch: { status: 'yes', sourceIds: ['home'] },
    macros: { status: 'yes', sourceIds: ['home', 'app-store'] },
    micronutrients: { status: 'unknown', sourceIds: [] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['app-store', 'home'] },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store', 'home'] },
    waterTracking: { status: 'yes', sourceIds: ['app-store', 'home'] },
    integrations: { status: 'yes', detail: 'Apple Health, Health Connect', sourceIds: ['app-store', 'home'] },
    languages: {
      status: 'yes',
      detail: 'EN, DE, FR, ES, PT, IT, RU, KO, TH, AR, PL, NL, SV, TR, UK, HE, NB',
      sourceIds: ['home', 'app-store'],
    },
  },
  extras: {},
  plan: { noCostTier: false, paidTiers: [], sourceIds: ['app-store', 'home'] },
};
