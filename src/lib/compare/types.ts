import type { CompareLanguage } from './registry';

export type { CompareLanguage };

/**
 * The rows of the at-a-glance table, in page order. The same rows are shown for both apps; a row
 * whose fact is not stated reads "not stated". Add a key here only together with a label in every
 * language's `glance.rows` (the type system enforces it) and a fact for Nutree and each competitor.
 */
export const FACT_KEYS = [
  'platforms',
  'photoLogging',
  'barcodeScan',
  'textLogging',
  'voiceLogging',
  'foodSearch',
  'macros',
  'micronutrients',
  'weeklyBudget',
  'mealIdeas',
  'exerciseLogging',
  'waterTracking',
  'integrations',
  'languages',
] as const;
export type FactKey = (typeof FACT_KEYS)[number];

/**
 * Rows a competitor may leave out: the table shows them for every page, "not stated" when the
 * competitor's facts have no entry. Added later than `FACT_KEYS`, so competitor files written
 * before them still type-check.
 */
export const OPTIONAL_FACT_KEYS = ['webApp', 'fasting'] as const;
export type OptionalFactKey = (typeof OPTIONAL_FACT_KEYS)[number];

/** Extra facts a page may mention outside the table (the "stronger" and "differently" sections). */
export const EXTRA_FACT_KEYS = [
  'aiCoach',
  'medicationTracking',
  'intermittentFasting',
  'adaptiveTargets',
  'ingredientBreakdown',
  'editAfterLogging',
  'goalBasedTargets',
] as const;
export type ExtraFactKey = (typeof EXTRA_FACT_KEYS)[number];

/** `unknown` means the repo (Nutree) or the competitor's own pages do not say; the page shows "not stated". */
export type FactStatus = 'yes' | 'no' | 'unknown';

export interface FactValue {
  status: FactStatus;
  /** Language-neutral detail shown in the table cell: platform names, language codes, device names. */
  detail?: string;
}

/** One thing Nutree does, and where in this repo it is stated. */
export interface NutreeFact extends FactValue {
  /** The file and the text the fact comes from. For `unknown`, what was searched and not found. */
  source: string;
}

/** One thing a competitor does, and which of its official pages say so. */
export interface CompetitorFact extends FactValue {
  /** Ids from `CompetitorFacts.sources`; required unless the status is `unknown`. */
  sourceIds: string[];
  /** `paid` when the competitor's own pages list it under its paid plan. */
  tier?: 'paid' | 'no-cost';
}

export interface CompareSource {
  id: string;
  title: string;
  url: string;
  /** Day the page was opened and the sentence confirmed, `YYYY-MM-DD`. */
  checked: string;
}

/** Language-neutral facts about one competitor, each with the official page that states it. */
export interface CompetitorFacts {
  /** The competitor's name as written everywhere (a trademark of its owner). */
  name: string;
  maker: { name: string; sourceIds: string[] };
  /** Hosts a source URL may be on besides the app stores (`apps.apple.com`, `play.google.com`). */
  officialDomains: string[];
  sources: CompareSource[];
  facts: Record<FactKey, CompetitorFact> & Partial<Record<OptionalFactKey, CompetitorFact>>;
  extras: Partial<Record<ExtraFactKey, CompetitorFact>>;
  plan: {
    /** Whether its own pages describe a no-cost tier. */
    noCostTier: boolean;
    /** Names of the paid tiers, as its own pages write them. Never a price. */
    paidTiers: string[];
    sourceIds: string[];
  };
}

export interface ComparePoint {
  title: string;
  text: string;
  /** Source ids (from the competitor's facts) the statement rests on; shown as numbered references. */
  sourceIds: string[];
  /** Set on a point about the competitor's own plans: only there may "free" (and translations) appear. */
  competitorPlan?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** The words every table cell can be, in one language. */
export interface StatusLabels {
  yes: string;
  no: string;
  unknown: string;
  /** A feature the competitor lists under its paid plan, e.g. "Yes, in a paid plan". */
  yesPaid: string;
}

/**
 * One language's page for one competitor, written natively (not translated from English). Only
 * what is specific to the competitor lives here; the section headings, the table labels, the
 * "what Nutree does differently" section and Nutree's plan wording are shared (`labels.ts`).
 */
export interface ComparePageCopy {
  /** Starts with the search term, e.g. "MyFitnessPal alternative: …"; at most 60 characters. */
  metaTitle: string;
  /** At most 160 characters. */
  metaDescription: string;
  h1: string;
  /** First paragraph; carries the search term. */
  intro: string;
  /** The short answer: two or three sentences on who should stay and who might prefer Nutree. */
  answer: string[];
  /** The competitor's plans in the table cell. "free" and its translations are allowed in `competitorPlan*` fields only. */
  competitorPlanCell: string;
  /** The competitor's plans in the price section, in words, no numbers. */
  competitorPlan: string;
  /** Mandatory: at least two sourced points where the competitor is stronger, written generously. */
  strongerIntro: string;
  stronger: ComparePoint[];
  /** Who each suits: list items that complete the heading ("… may suit you if you"). */
  suits: { competitor: string[]; nutree: string[] };
  /** Four questions people ask, answered from the facts. */
  faq: FaqItem[];
  /** "<Name> is a trademark of its owner; Nutree is not affiliated with or endorsed by it." */
  trademark: string;
}

export interface CompetitorCard {
  /** The competitor's name, the anchor text of every link to its page (unique per language). */
  name: string;
  /** One sentence for its card on the index. */
  summary: string;
}

export interface CompareContent {
  facts: CompetitorFacts;
  copy: Partial<Record<CompareLanguage, ComparePageCopy>>;
}
