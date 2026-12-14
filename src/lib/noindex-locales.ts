/**
 * Locales left out of Google's index. Drop a code from this list to index that locale again.
 *
 * `zh` is Simplified Chinese (`/zh`). Traditional Chinese (`zh-tw`) is not in this list.
 * The pages stay up, the language switcher still links to them, and robots.txt still
 * allows the crawl so Google can fetch the page and see the noindex tag.
 */
export const NOINDEX_LOCALES = ['ar', 'km', 'my', 'zh', 'de'] as const;

export type NoindexLocale = (typeof NOINDEX_LOCALES)[number];

const NOINDEX_LOCALE_SET: ReadonlySet<string> = new Set(NOINDEX_LOCALES);

/** `<meta name="robots" content="noindex, follow">` via the Metadata API. */
export const NOINDEX_ROBOTS = { index: false, follow: true } as const;

/** Same directive as an `X-Robots-Tag` response header. */
export const NOINDEX_ROBOTS_TAG = 'noindex, follow';

export function isNoindexLocale(locale: string | null | undefined): locale is NoindexLocale {
  return locale != null && NOINDEX_LOCALE_SET.has(locale);
}

/**
 * True for `/zh` and `/zh/tdee-calculator`, false for `/zh-tw` and `/zh-tw/...`.
 * A trailing slash, query, or hash does not change the result.
 */
export function isNoindexLocalePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  const trimmed = withoutQuery.length > 1 && withoutQuery.endsWith('/') ? withoutQuery.slice(0, -1) : withoutQuery;
  const segment = (trimmed.startsWith('/') ? trimmed.slice(1) : trimmed).split('/')[0];
  return isNoindexLocale(segment);
}

/** Drop noindexed locales from an hreflang map. `x-default` and every other language stay. */
export function indexedLanguageAlternates(languages: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(languages).filter(([lang]) => !isNoindexLocale(lang)));
}
