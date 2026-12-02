import { isBlogLocale, type BlogLocale } from './blog-locales';

/**
 * Which languages have a blog with at least one published post, for code that runs in the browser
 * (header, footer, language picker) and so cannot read content/blog. next.config.js sets
 * NEXT_PUBLIC_BLOG_LIVE_LOCALES at build time from the folders (scripts/blog-live-locales.cjs);
 * server code asks blogHasPosts() in blog.ts, which gives the same answer. Without the variable
 * only Vietnamese and English count, so a missing build step can never expose an empty blog.
 */
export function getLiveBlogLocales(): readonly BlogLocale[] {
  const value = process.env.NEXT_PUBLIC_BLOG_LIVE_LOCALES;
  if (value === undefined) return ['vi', 'en'];
  return value.split(',').filter(isBlogLocale);
}

export function isBlogLive(locale: string | null | undefined): locale is BlogLocale {
  return getLiveBlogLocales().some((live) => live === locale);
}
