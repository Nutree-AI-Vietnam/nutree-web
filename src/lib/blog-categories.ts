import { BLOG_LOCALES, BLOG_LOCALE_LIST, type BlogLocale } from './blog-locales';

export interface BlogCategory {
  /** Shared key that pairs a category with its counterpart in the other language. */
  id: string;
  /** URL segment and frontmatter value in this category's language. */
  slug: string;
  label: string;
  description: string;
}

/**
 * Blog categories per language, defined with the rest of each language's settings in
 * blog-locales.ts. A post's `category` frontmatter must be one of its language's slugs, and each
 * slug becomes a page at /blog/chu-de/<slug> (Vietnamese) or /<code>/blog/topic/<slug> (every other
 * language, such as /en/blog/topic/<slug> and /ja/blog/topic/<slug>). Categories that share an `id` are the same topic, and their
 * pages link to each other with hreflang; give a language-specific `id` to a topic with no twin.
 */
export const BLOG_CATEGORIES = Object.fromEntries(
  BLOG_LOCALE_LIST.map((locale) => [locale, BLOG_LOCALES[locale].categories])
) as Record<BlogLocale, readonly BlogCategory[]>;

export function getCategory(locale: BlogLocale, slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES[locale].find((category) => category.slug === slug);
}

/** The same topic in another language, matched by `id`. */
export function getCategoryById(locale: BlogLocale, id: string): BlogCategory | undefined {
  return BLOG_CATEGORIES[locale].find((category) => category.id === id);
}
