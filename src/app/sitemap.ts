import type { MetadataRoute } from 'next';
import {
  blogHasPosts,
  getActiveCategories,
  getAllPosts,
  getCategoryPath,
  getCategoryPaths,
  getLanguageAlternates,
  getPostPaths,
  type BlogPost,
} from '@/lib/blog';
import { BLOG_LOCALES, BLOG_LOCALE_LIST, type BlogLocale } from '@/lib/blog-locales';
import { SITE_CONFIG } from '@/lib/constants';
import {
  calculatorAlternates,
  calculatorFromPath,
  CALCULATOR_PATHS,
  CALCULATOR_TOOLS,
  toolsIndexAlternates,
  toolsIndexFromPath,
  TOOLS_INDEX_PATHS,
} from '@/lib/calculator-tools';
import { CALORIE_SCANNER_ALTERNATES, CALORIE_SCANNER_PATH } from '@/lib/calorie-scanner-content';
import {
  COMPARE_LANGUAGES,
  COMPETITOR_IDS,
  compareAlternates,
  compareFromPath,
  compareIndexAlternates,
  compareIndexAvailable,
  compareIndexFromPath,
  compareIndexPath,
  comparePath,
  competitorLanguages,
} from '@/lib/compare/registry';
import { HOME_LANGUAGE_ALTERNATES, HOME_PATH } from '@/lib/home-language';
import { INTL_HOME_PATH, INTL_LANGUAGES, intlLanguageFromPath } from '@/lib/intl-languages';
import { PAGE_FAMILIES, pageFamilyAlternates, pageFamilyFromPath, pageFamilyPath, type PageFamily } from '@/lib/intl-page-paths';
import { ABOUT_ALTERNATES, ABOUT_PATH, aboutFromPath } from '@/lib/about-content';
import { AFFILIATE_ALTERNATES, AFFILIATE_PATH, affiliateFromPath } from '@/lib/affiliate-content';
import {
  EMBED_LANDING_ALTERNATES,
  EMBED_LANDING_PATH,
  embedLandingFromPath,
  isEmbedWidgetPath,
} from '@/lib/embed-landing-content';
import { EDITORIAL_ALTERNATES, EDITORIAL_PATH, editorialFromPath } from '@/lib/editorial-paths';
import { MEAL_PLAN_PRESETS, mealPlanPresetPath } from '@/lib/meal-plan-presets';
import { PRIVACY_PATH } from '@/lib/privacy-path';
import { VN_CALORIE_TABLE_PATH } from '@/lib/vn-calorie-table';
import { foodHubAlternates, foodHubPath, FOOD_LOCALES, getAllFoodSitemapPaths } from '@/lib/food-db';
import { isNoindexLocalePath } from '@/lib/noindex-locales';
import { contentLastModified, sourceFilesForSitemapPath } from '@/lib/sitemap-lastmod';

type SitemapEntry = MetadataRoute.Sitemap[number];

/** The translated pages use the same settings as their Vietnamese and English twins. */
function intlPageSettings(family: PageFamily): Pick<SitemapEntry, 'changeFrequency' | 'priority'> {
  if (family === 'faq' || family === 'why') return { changeFrequency: 'monthly', priority: 0.8 };
  if (family === 'research') return { changeFrequency: 'monthly', priority: 0.7 };
  if (family === 'contact') return { changeFrequency: 'yearly', priority: 0.5 };
  if (family === 'delete-account') return { changeFrequency: 'yearly', priority: 0.4 };
  return { changeFrequency: 'yearly', priority: 0.3 };
}

// Keep thin compliance/legal translations out of the sitemap so crawl budget stays on
// homepages, blogs, calculators, comparisons, and core product pages (why/research/faq/contact).
const SITEMAP_INTL_FAMILIES: ReadonlySet<PageFamily> = new Set(['why', 'research', 'faq', 'contact']);

const INTL_PAGE_ROUTES = PAGE_FAMILIES.filter((family) => SITEMAP_INTL_FAMILIES.has(family)).flatMap((family) =>
  INTL_LANGUAGES.map((language) => ({ path: pageFamilyPath(family, language), ...intlPageSettings(family) }))
);

const ROUTES: Array<Pick<SitemapEntry, 'changeFrequency' | 'priority'> & { path: string }> = [
  { path: HOME_PATH.vi, changeFrequency: 'weekly', priority: 1 },
  { path: HOME_PATH.en, changeFrequency: 'weekly', priority: 1 },
  { path: CALORIE_SCANNER_PATH.vi, changeFrequency: 'monthly', priority: 0.9 },
  { path: CALORIE_SCANNER_PATH.en, changeFrequency: 'monthly', priority: 0.9 },
  { path: CALORIE_SCANNER_PATH.es, changeFrequency: 'monthly', priority: 0.9 },
  ...INTL_LANGUAGES.map((language) => ({ path: INTL_HOME_PATH[language], changeFrequency: 'weekly' as const, priority: 0.9 })),
  ...CALCULATOR_TOOLS.flatMap((tool) =>
    Object.values(CALCULATOR_PATHS[tool]).map((path) => ({ path, changeFrequency: 'monthly' as const, priority: 0.8 }))
  ),
  ...Object.values(TOOLS_INDEX_PATHS).map((path) => ({ path, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ...COMPARE_LANGUAGES.filter(compareIndexAvailable).map((language) => ({
    path: compareIndexPath(language),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
  ...COMPETITOR_IDS.flatMap((id) =>
    competitorLanguages(id).map((language) => ({ path: comparePath(id, language), changeFrequency: 'monthly' as const, priority: 0.8 }))
  ),
  { path: '/why', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/en/why', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/en/faq', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/delete-account', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/en/delete-account', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/mua-goi', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/thuc-don-giam-can', changeFrequency: 'monthly', priority: 0.8 },
  ...MEAL_PLAN_PRESETS.map((kcal) => ({
    path: mealPlanPresetPath(kcal),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
  { path: VN_CALORIE_TABLE_PATH, changeFrequency: 'weekly', priority: 0.9 },
  { path: '/ngan-sach-calo-tuan', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/bao-cao-an-uong-2026', changeFrequency: 'monthly', priority: 0.9 },
  ...getAllFoodSitemapPaths().map((path) => ({
    path,
    changeFrequency: 'monthly' as const,
    priority: FOOD_LOCALES.some((locale) => foodHubPath(locale) === path) ? 0.9 : 0.75,
  })),
  { path: '/research', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/en/research', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/en/contact', changeFrequency: 'yearly', priority: 0.5 },
  { path: ABOUT_PATH.vi, changeFrequency: 'yearly', priority: 0.5 },
  { path: ABOUT_PATH.en, changeFrequency: 'yearly', priority: 0.5 },
  { path: ABOUT_PATH.es, changeFrequency: 'yearly', priority: 0.5 },
  { path: EMBED_LANDING_PATH.vi, changeFrequency: 'monthly', priority: 0.6 },
  { path: EMBED_LANDING_PATH.en, changeFrequency: 'monthly', priority: 0.6 },
  { path: EMBED_LANDING_PATH.es, changeFrequency: 'monthly', priority: 0.6 },
  { path: AFFILIATE_PATH.vi, changeFrequency: 'monthly', priority: 0.6 },
  { path: AFFILIATE_PATH.en, changeFrequency: 'monthly', priority: 0.6 },
  { path: AFFILIATE_PATH.es, changeFrequency: 'monthly', priority: 0.6 },
  { path: AFFILIATE_PATH.id, changeFrequency: 'monthly', priority: 0.6 },
  { path: AFFILIATE_PATH.th, changeFrequency: 'monthly', priority: 0.6 },
  { path: EDITORIAL_PATH.vi, changeFrequency: 'yearly', priority: 0.4 },
  { path: EDITORIAL_PATH.en, changeFrequency: 'yearly', priority: 0.4 },
  { path: EDITORIAL_PATH.es, changeFrequency: 'yearly', priority: 0.4 },
  { path: PRIVACY_PATH.vi, changeFrequency: 'yearly', priority: 0.3 },
  { path: PRIVACY_PATH.en, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/en/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/usage', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/en/usage', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/pricing', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/en/pricing', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/payment', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/en/payment', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/cancellation', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/en/cancellation', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/complaints', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/en/complaints', changeFrequency: 'yearly', priority: 0.3 },
  ...INTL_PAGE_ROUTES,
];

/** Newest `updated` date among the posts, so a listing changes date whenever one of its posts does. */
function latestUpdate(posts: BlogPost[]): string | undefined {
  return posts.reduce<string | undefined>(
    (latest, post) => (!latest || post.updated > latest ? post.updated : latest),
    undefined
  );
}

const absoluteUrl = (path: string) => `${SITE_CONFIG.url}${path}`;

/** hreflang alternates as absolute URLs, for pages that exist in both languages. */
function alternates(paths: Partial<Record<BlogLocale, string>>): Pick<SitemapEntry, 'alternates'> {
  const languages = getLanguageAlternates(paths);
  return languages
    ? { alternates: { languages: Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, absoluteUrl(path)])) } }
    : {};
}

/**
 * One language's blog index, each category with posts, and every post. Numbered pages stay out: they
 * only list posts.
 */
function blogEntries(locale: BlogLocale): MetadataRoute.Sitemap {
  // A blog without posts is a thin page: it stays out of the sitemap until its first post.
  if (!blogHasPosts(locale)) return [];
  const posts = getAllPosts(locale);
  const indexPaths = Object.fromEntries(
    BLOG_LOCALE_LIST.filter(blogHasPosts).map((item) => [item, BLOG_LOCALES[item].path])
  );

  return [
    {
      url: absoluteUrl(BLOG_LOCALES[locale].path),
      lastModified: latestUpdate(posts),
      changeFrequency: 'daily',
      priority: 0.8,
      ...alternates(indexPaths),
    },
    ...getActiveCategories(locale).map((category): SitemapEntry => ({
      url: absoluteUrl(getCategoryPath(locale, category.slug)),
      lastModified: latestUpdate(posts.filter((post) => post.category.slug === category.slug)),
      changeFrequency: 'weekly',
      priority: 0.6,
      ...alternates(getCategoryPaths(category)),
    })),
    ...posts.map((post): SitemapEntry => ({
      url: absoluteUrl(post.url),
      lastModified: post.updated,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: post.images.map((image) => absoluteUrl(image.src)),
      ...alternates(getPostPaths(post)),
    })),
  ];
}

const homeLanguages = Object.fromEntries(
  Object.entries(HOME_LANGUAGE_ALTERNATES).map(([lang, path]) => [lang, absoluteUrl(path)])
);

function absoluteAll(alternates: Record<string, string>) {
  return Object.fromEntries(Object.entries(alternates).map(([lang, href]) => [lang, absoluteUrl(href)]));
}

function calculatorLanguages(path: string) {
  const calculator = calculatorFromPath(path);
  if (!calculator) return undefined;
  return Object.fromEntries(
    Object.entries(calculatorAlternates(calculator.tool)).map(([lang, href]) => [lang, absoluteUrl(href)])
  );
}

function languagesForSitemapPath(path: string) {
  // The twelve page families (policies, FAQ, delete-account, why, research, contact) list all seven languages from any of them.
  const page = pageFamilyFromPath(path);
  if (page) {
    return Object.fromEntries(Object.entries(pageFamilyAlternates(page.family)).map(([lang, href]) => [lang, absoluteUrl(href)]));
  }
  const calculator = calculatorLanguages(path);
  if (calculator) return calculator;
  const comparison = compareFromPath(path);
  if (comparison) return absoluteAll(compareAlternates(comparison.id));
  if (compareIndexFromPath(path)) return absoluteAll(compareIndexAlternates());
  if (toolsIndexFromPath(path)) {
    return Object.fromEntries(Object.entries(toolsIndexAlternates()).map(([lang, href]) => [lang, absoluteUrl(href)]));
  }
  if (path === CALORIE_SCANNER_PATH.vi || path === CALORIE_SCANNER_PATH.en || path === CALORIE_SCANNER_PATH.es) {
    return absoluteAll(CALORIE_SCANNER_ALTERNATES);
  }
  if (aboutFromPath(path)) return absoluteAll(ABOUT_ALTERNATES);
  if (affiliateFromPath(path)) return absoluteAll(AFFILIATE_ALTERNATES);
  if (embedLandingFromPath(path)) return absoluteAll(EMBED_LANDING_ALTERNATES);
  if (editorialFromPath(path)) return absoluteAll(EDITORIAL_ALTERNATES);
  if (FOOD_LOCALES.some((locale) => foodHubPath(locale) === path)) {
    return absoluteAll(foodHubAlternates());
  }
  if (path === HOME_PATH.vi || path === HOME_PATH.en || intlLanguageFromPath(path)) return homeLanguages;
  return undefined;
}

/** Widget embeds, API handlers, and image routes are not documents. Landing pages under /embed stay in. */
function isDocumentUrl(url: string): boolean {
  const pathname = new URL(url).pathname;
  if (isEmbedWidgetPath(pathname) || pathname.startsWith('/api')) return false;
  if (pathname.includes('opengraph-image') || pathname.includes('twitter-image')) return false;
  return true;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ROUTES.map(({ path, changeFrequency, priority }) => {
    const languages = languagesForSitemapPath(path);
    const lastModified = contentLastModified(sourceFilesForSitemapPath(path));
    return {
      url: `${SITE_CONFIG.url}${path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
      ...(languages ? { alternates: { languages } } : {}),
    };
  });

  return [...pages, ...BLOG_LOCALE_LIST.flatMap(blogEntries)].filter((entry) => {
    const pathname = entry.url.slice(SITE_CONFIG.url.length) || '/';
    return isDocumentUrl(entry.url) && !isNoindexLocalePath(pathname);
  });
}
