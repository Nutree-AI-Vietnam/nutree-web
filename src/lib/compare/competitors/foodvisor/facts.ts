import type { CompetitorFacts } from '../../types';

/**
 * Foodvisor, from its OWN store listings only. Each source was opened on 2026-12-03 and the
 * sentence confirmed (the quoted text is what the listing said that day):
 *
 * - app-store (https://apps.apple.com/fr/app/id1064020872, seller "Foodvisor", French listing):
 *   "Prenez votre repas en photo : l'IA identifie tout instantanément" / "Parlez directement à
 *   l'app : Foodvisor comprend et enregistre" / "Tapez en quelques mots : Trouvez vos aliments
 *   parmi des milliers grâce à la recherche intelligente" / "Scannez un code-barres" /
 *   "Calories, macronutriments, vitamines et minéraux en un coup d'œil" / "Hydratation, jeûne
 *   intermittent, activité physique" / "Synchronisation avec Apple Santé" / "un programme sur
 *   mesure, conçu par des experts en nutrition" / "Rencontrez votre graine … Complétez vos quêtes
 *   du jour" / "Rejoignez une communauté de milliers d'utilisateurs qui partagent leurs progrès,
 *   leurs recettes" / "PASSEZ À FOODVISOR PREMIUM … Analyse complète de vos repas : vitamines,
 *   minéraux, micronutriments … Votre programme de nutrition personnalisé … Des séances de sport
 *   en illimité … Tous nos programmes d'intermittent fasting … Des centaines de recettes saines et
 *   personnalisées … Aucune publicité"; the Languages list (CS DA NL EN FI FR DE EL HU IT JA KO NB
 *   PL PT RU ZH ES SV TR); universal iPhone and iPad app.
 * - google-play (https://play.google.com/store/apps/details?id=io.foodvisor.foodvisor, French
 *   listing): the same logging methods; "Hydratation, activité physique"; "Synchronisation avec
 *   Google Fit"; the same Premium list without the fasting line.
 *
 * Left out because no official page we could read states it: a web app and a plain statement of
 * what the app does without a subscription (www.foodvisor.io did not answer: the connection timed
 * out, and a second reader returned only the page title), a weekly or rebalancing calorie budget,
 * and medication tracking. The listings also quote user counts, a rating, an award, a ranking and a
 * weight-loss average from an internal study; none of it is used.
 */
export const FOODVISOR_FACTS: CompetitorFacts = {
  name: 'Foodvisor',
  maker: { name: 'Foodvisor', sourceIds: ['app-store'] },
  officialDomains: ['foodvisor.io'],
  sources: [
    {
      id: 'app-store',
      title: 'Foodvisor - Calorie et Régime, fiche App Store (France)',
      url: 'https://apps.apple.com/fr/app/id1064020872',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'Foodvisor - Calorie et Régime, fiche Google Play (France)',
      url: 'https://play.google.com/store/apps/details?id=io.foodvisor.foodvisor&hl=fr&gl=fr',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    barcodeScan: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    textLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    voiceLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    foodSearch: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    macros: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    micronutrients: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['app-store', 'google-play'], tier: 'paid' },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    waterTracking: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    integrations: { status: 'yes', detail: 'Apple Health, Google Fit', sourceIds: ['app-store', 'google-play'] },
    languages: {
      status: 'yes',
      detail: 'CS, DA, NL, EN, FI, FR, DE, EL, HU, IT, JA, KO, NB, PL, PT, RU, ZH, ES, SV, TR',
      sourceIds: ['app-store'],
    },
  },
  extras: {
    intermittentFasting: { status: 'yes', sourceIds: ['app-store'], tier: 'paid' },
  },
  plan: { noCostTier: false, paidTiers: ['Foodvisor Premium'], sourceIds: ['app-store', 'google-play'] },
};
