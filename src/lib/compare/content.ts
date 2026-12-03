import { MYFITNESSPAL_CARD } from './competitors/myfitnesspal/card';
import {
  competitorsIn,
  type CompareLanguage,
  type CompetitorId,
} from './registry';
import type { CompareContent, CompetitorCard } from './types';
import { FOODVISOR_CARD } from './competitors/foodvisor/card';
import { ASKEN_CARD } from './competitors/asken/card';
import { CALOMEAL_CARD } from './competitors/calomeal/card';
import { FITIA_CARD } from './competitors/fitia/card';
import { BOOHEE_CARD } from './competitors/boohee/card';
// --- add new competitor card imports above this line ---

interface CompareRegistration {
  /** Name and one-sentence summary per language: small, safe to import from the footer and the index. */
  card: Partial<Record<CompareLanguage, CompetitorCard>>;
  /** The competitor's facts and page copy, loaded on demand (the pages and the shared tests use it). */
  content: () => Promise<CompareContent>;
}

/**
 * Each competitor's own content, in one place. A new competitor adds ONE import line above (its
 * card) and ONE entry below; everything shared (index, sitemap, language picker, generic tests)
 * reads from here and from the registry, so the shared files never name a competitor. The map is
 * typed against the registry, so a competitor in `registry.ts` without an entry here fails
 * `npm run type-check`.
 *
 * The full copy is behind a dynamic import on purpose: the footer is in every page's client bundle
 * and must not carry seven languages of every comparison.
 */
export const COMPARE_CONTENT: Record<CompetitorId, CompareRegistration> = {
  myfitnesspal: {
    card: MYFITNESSPAL_CARD,
    content: () => import('./competitors/myfitnesspal/content').then((m) => m.MYFITNESSPAL_CONTENT),
  },
  foodvisor: { card: FOODVISOR_CARD, content: () => import('./competitors/foodvisor/content').then((m) => m.FOODVISOR_CONTENT) },
  asken: { card: ASKEN_CARD, content: () => import('./competitors/asken/content').then((m) => m.ASKEN_CONTENT) },
  calomeal: { card: CALOMEAL_CARD, content: () => import('./competitors/calomeal/content').then((m) => m.CALOMEAL_CONTENT) },
  fitia: { card: FITIA_CARD, content: () => import('./competitors/fitia/content').then((m) => m.FITIA_CONTENT) },
  boohee: { card: BOOHEE_CARD, content: () => import('./competitors/boohee/content').then((m) => m.BOOHEE_CONTENT) },
  // --- add new competitors above this line ---
};

/** The competitor's name in a language: the anchor text of every link to its page. */
export function competitorName(id: CompetitorId, language: CompareLanguage): string {
  return COMPARE_CONTENT[id].card[language]?.name ?? '';
}

/** One-sentence description of a comparison in a language, for its card on the index. */
export function competitorSummary(id: CompetitorId, language: CompareLanguage): string {
  return COMPARE_CONTENT[id].card[language]?.summary ?? '';
}

/** Competitors with a page in the language, in index order. */
export function comparisonsIn(language: CompareLanguage): CompetitorId[] {
  return competitorsIn(language);
}
