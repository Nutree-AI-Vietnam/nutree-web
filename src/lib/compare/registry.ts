/**
 * Registry of the comparison pages ("<app> alternative") and where each one lives. The sitemap, the
 * language picker, the footer, the index and the routing helpers all read from here, so adding a
 * competitor is one line in `COMPARE_REGISTRY` (plus its own files; see docs/adding-a-comparison.md).
 *
 * URLs: Vietnamese `/so-sanh/<slug>`, English `/en/compare/<slug>`, the other five `/<lang>/compare/<slug>`.
 * A competitor lists the languages it has a page in; the others do not exist (404) and are left out
 * of hreflang and of that language's index.
 *
 * This file must stay free of imports from the rest of `src/lib` (intl-languages imports it).
 * `noindex-locales` is the exception: that module imports nothing, so the cycle stays broken.
 */
import { indexedLanguageAlternates } from '../noindex-locales';

export const COMPARE_LANGUAGES = ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] as const;
export type CompareLanguage = (typeof COMPARE_LANGUAGES)[number];

interface CompareEntry {
  /** Key used in the content registry (`content.ts`) and the card. */
  id: string;
  /** URL slug, `<app>-alternative`; the same in every language. */
  slug: string;
  /** Languages this competitor has pages in. */
  languages: readonly CompareLanguage[];
}

/** One competitor per line, in the order the index lists them. */
export const COMPARE_REGISTRY = [
  { id: 'myfitnesspal', slug: 'myfitnesspal-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'cal-ai', slug: 'cal-ai-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'lose-it', slug: 'lose-it-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'cronometer', slug: 'cronometer-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'macrofactor', slug: 'macrofactor-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'yazio', slug: 'yazio-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'lifesum', slug: 'lifesum-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'foodvisor', slug: 'foodvisor-alternative', languages: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] },
  { id: 'asken', slug: 'asken-alternative', languages: ['ja', 'en'] },
  { id: 'calomeal', slug: 'calomeal-alternative', languages: ['ja', 'en'] },
  { id: 'fitia', slug: 'fitia-alternative', languages: ['es', 'en'] },
  { id: 'boohee', slug: 'boohee-alternative', languages: ['zh', 'en'] },
  { id: 'welmi', slug: 'welmi-alternative', languages: ['vi', 'en', 'es'] },
  // --- add new competitors above this line ---
] as const satisfies readonly CompareEntry[];

export type CompetitorId = (typeof COMPARE_REGISTRY)[number]['id'];
export const COMPETITOR_IDS: readonly CompetitorId[] = COMPARE_REGISTRY.map((entry) => entry.id);

const ENTRIES: Record<CompetitorId, CompareEntry> = Object.fromEntries(
  COMPARE_REGISTRY.map((entry) => [entry.id, entry]),
) as unknown as Record<CompetitorId, CompareEntry>;

const INDEX_SLUG = { vi: 'so-sanh', other: 'compare' } as const;
/** Segment under /en, /es, /fr, /de, /ja and /zh. */
export const INTL_COMPARE_SEGMENT: string = INDEX_SLUG.other;

export function compareSlug(id: CompetitorId): string {
  return ENTRIES[id].slug;
}

export function competitorLanguages(id: CompetitorId): readonly CompareLanguage[] {
  return ENTRIES[id].languages;
}

export function hasComparePage(id: CompetitorId, language: CompareLanguage): boolean {
  return ENTRIES[id].languages.includes(language);
}

/** Competitors with a page in a language, in registry order. */
export function competitorsIn(language: CompareLanguage): CompetitorId[] {
  return COMPETITOR_IDS.filter((id) => hasComparePage(id, language));
}

/** Whether a site language is one the comparison pages can be written in. */
export function isCompareLanguage(language: string | null | undefined): language is CompareLanguage {
  return (COMPARE_LANGUAGES as readonly (string | null | undefined)[]).includes(language);
}

/**
 * A language has an index only when at least one competitor has a page in it. Takes any site
 * language: one the comparison pages are not written in has no index.
 */
export function compareIndexAvailable(language: string): language is CompareLanguage {
  return isCompareLanguage(language) && competitorsIn(language).length > 0;
}

export function compareIndexPath(language: CompareLanguage): string {
  return language === 'vi' ? `/${INDEX_SLUG.vi}` : `/${language}/${INDEX_SLUG.other}`;
}

export function comparePath(id: CompetitorId, language: CompareLanguage): string {
  return `${compareIndexPath(language)}/${ENTRIES[id].slug}`;
}

/** hreflang → path for one competitor: its indexed languages, and x-default on English (else its first language). */
export function compareAlternates(id: CompetitorId): Record<string, string> {
  const languages = ENTRIES[id].languages;
  const alternates = Object.fromEntries(languages.map((language) => [language, comparePath(id, language)]));
  const fallback = languages.includes('en') ? 'en' : languages[0];
  return indexedLanguageAlternates({ ...alternates, 'x-default': comparePath(id, fallback) });
}

/** hreflang → path for the indexes that exist, x-default on English (else the first that exists). */
export function compareIndexAlternates(): Record<string, string> {
  const languages = COMPARE_LANGUAGES.filter(compareIndexAvailable);
  const alternates = Object.fromEntries(languages.map((language) => [language, compareIndexPath(language)]));
  const fallback = languages.includes('en') ? 'en' : languages[0];
  return indexedLanguageAlternates({ ...alternates, 'x-default': compareIndexPath(fallback) });
}

function cleanPath(pathname: string | null | undefined): string | undefined {
  if (!pathname) return undefined;
  const clean = pathname.split('?')[0].split('#')[0];
  return clean.length > 1 ? clean.replace(/\/$/, '') : clean;
}

/** Which competitor and language a path is, ignoring a trailing slash, a query and a hash. */
export function compareFromPath(
  pathname: string | null | undefined,
): { id: CompetitorId; language: CompareLanguage } | undefined {
  const path = cleanPath(pathname);
  if (!path) return undefined;
  for (const id of COMPETITOR_IDS) {
    const language = ENTRIES[id].languages.find((item) => comparePath(id, item) === path);
    if (language) return { id, language };
  }
  return undefined;
}

/** Which language's compare index a path is, if it is one that exists. */
export function compareIndexFromPath(pathname: string | null | undefined): CompareLanguage | undefined {
  const path = cleanPath(pathname);
  return COMPARE_LANGUAGES.find((language) => compareIndexAvailable(language) && compareIndexPath(language) === path);
}

/**
 * Where the language picker should go from a compare page or index to another language: the same
 * comparison if it exists there, else that language's index, else undefined (the caller falls back
 * to the home page).
 */
export function compareSwitchTarget(pathname: string | null | undefined, target: string): string | undefined {
  const page = compareFromPath(pathname);
  if (!isCompareLanguage(target)) return undefined;
  if (page) {
    if (hasComparePage(page.id, target)) return comparePath(page.id, target);
    return compareIndexAvailable(target) ? compareIndexPath(target) : undefined;
  }
  if (compareIndexFromPath(pathname)) return compareIndexAvailable(target) ? compareIndexPath(target) : undefined;
  return undefined;
}

/** Static params for the routes `/<lang>/compare/[slug]`: every (language, slug) that exists among `languages`. */
export function compareParams(languages: readonly string[]): Array<{ lang: string; slug: string }> {
  return COMPETITOR_IDS.flatMap((id) =>
    ENTRIES[id].languages
      .filter((language) => languages.includes(language))
      .map((language) => ({ lang: language, slug: ENTRIES[id].slug })),
  );
}

/** Competitor id for a slug in a language, if that page exists. */
export function competitorForSlug(slug: string, language: string): CompetitorId | undefined {
  if (!isCompareLanguage(language)) return undefined;
  return COMPETITOR_IDS.find((id) => ENTRIES[id].slug === slug && hasComparePage(id, language));
}

/**
 * Whether path segments (`['es', 'compare']` or `['es', 'compare', '<slug>']`) are a compare page
 * that exists. Used by `intlLanguageFromPath`.
 */
export function isIntlComparePath(segments: readonly string[]): boolean {
  const [language, segment, slug, ...rest] = segments;
  if (segment !== INTL_COMPARE_SEGMENT || rest.length > 0) return false;
  if (slug === undefined) return compareIndexAvailable(language);
  return competitorForSlug(slug, language) !== undefined;
}
