import type { Metadata } from 'next';
import { blogHasPosts, getLanguageAlternates } from './blog';
import { BLOG_LOCALES, BLOG_LOCALE_LIST, type BlogLocale } from './blog-locales';
import { createPageMetadata } from './seo';

/** Metadata of a blog listing page (index, topic or numbered page) in one language. */
export function listingMetadata(
  locale: BlogLocale,
  input: { title: string; description: string; path: string; languages?: Record<string, string>; noindex?: boolean }
): Metadata {
  const config = BLOG_LOCALES[locale];
  return createPageMetadata({
    ...input,
    ogLocale: config.ogLocale,
    feed: { url: config.feedPath, title: config.name },
  });
}

/**
 * Metadata of a blog's index page. Every language has an index, but only a blog with posts is
 * indexable and pairs with the others by hreflang; an empty one is noindex and listed by no other
 * blog, so thin pages never reach search results.
 */
export function blogIndexMetadata(locale: BlogLocale): Metadata {
  const config = BLOG_LOCALES[locale];
  const hasPosts = blogHasPosts(locale);
  return listingMetadata(locale, {
    title: config.indexTitle,
    description: config.description,
    path: config.path,
    noindex: !hasPosts,
    languages: hasPosts
      ? getLanguageAlternates(
          Object.fromEntries(BLOG_LOCALE_LIST.filter(blogHasPosts).map((item) => [item, BLOG_LOCALES[item].path]))
        )
      : undefined,
  });
}
