import type { Metadata } from 'next';
import { SITE_CONFIG } from './constants';
import { indexedLanguageAlternates, isNoindexLocalePath, NOINDEX_ROBOTS } from './noindex-locales';

export const SITE_TITLE = 'Nutree | App Đếm Calo Bằng Hình Ảnh AI, Track Macro & Bữa Ăn';

export const SITE_DESCRIPTION =
  'Không phải app đếm calo bình thường. Nutree tự điều chỉnh mục tiêu hằng ngày, gợi ý bữa ăn và track macro cho bạn bằng AI. Ứng dụng tải miễn phí trên iOS và Android. Nutree không có gói miễn phí; cần đăng ký gói để dùng.';

/** English counterpart of SITE_TITLE. No ranking or accuracy claim. */
export const SITE_TITLE_EN = 'Nutree | AI Calorie Scanner App, Macro Tracker & Meal Assistant';

/** Existing English product description from site config. */
export const SITE_DESCRIPTION_EN = SITE_CONFIG.description;

/**
 * Search results cut a title at about 60 characters. A post title that already fills that space
 * goes out on its own; shorter ones carry the brand. Google shows the site name on its own line
 * above the title either way.
 */
const SEARCH_TITLE_LIMIT = 60;
const BRAND_SUFFIX = ' | Nutree';

export function postPageTitle(title: string): string {
  return [...title].length + BRAND_SUFFIX.length <= SEARCH_TITLE_LIMIT ? `${title}${BRAND_SUFFIX}` : title;
}

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Nutree, trợ lý dinh dưỡng AI trên iOS và Android',
};

interface PageMetadataInput {
  title: string;
  description: string;
  /** Route path such as '/faq'. Sets the canonical URL and og:url; omit it where no single URL applies. */
  path?: string;
  ogType?: 'website' | 'article';
  /** Shorter copy for social cards when the search description runs long. */
  ogDescription?: string;
  /** Share image in place of the default card, such as a blog post's cover. */
  image?: { url: string; alt: string; width?: number; height?: number };
  /** Open Graph article fields; implies og:type article. Times are ISO 8601. */
  article?: { publishedTime: string; modifiedTime: string; section: string; tags: string[] };
  keywords?: string[];
  /** RSS feed advertised with a <link rel="alternate">, so feed readers can find it from the page. */
  feed?: { url: string; title: string };
  /** Open Graph locale such as en_US; defaults to the site's Vietnamese. */
  ogLocale?: string;
  /** hreflang → path of this page in each language, rendered as <link rel="alternate" hreflang>. */
  languages?: Record<string, string>;
  /** Keeps the page out of search results while its links are still followed. */
  noindex?: boolean;
}

/**
 * Page metadata with complete Open Graph and Twitter objects. Next replaces these objects
 * wholesale rather than merging them with the layout's, so a page that set only a title
 * would lose the share image and locale.
 */
export function createPageMetadata({
  title,
  description,
  path,
  ogType = 'website',
  ogDescription,
  image = DEFAULT_OG_IMAGE,
  article,
  keywords,
  feed,
  ogLocale = 'vi_VN',
  languages,
  noindex,
}: PageMetadataInput): Metadata {
  const socialDescription = ogDescription ?? description;
  const indexedLanguages = languages ? indexedLanguageAlternates(languages) : undefined;
  const languageAlternates =
    indexedLanguages && Object.keys(indexedLanguages).length > 0 ? indexedLanguages : undefined;
  const hideFromIndex = Boolean(noindex) || Boolean(path && isNoindexLocalePath(path));
  const openGraph = {
    title,
    description: socialDescription,
    ...(path && { url: path }),
    siteName: SITE_CONFIG.name,
    locale: ogLocale,
    images: [image],
  };

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 && { keywords }),
    ...(hideFromIndex && { robots: NOINDEX_ROBOTS }),
    ...((path || feed || languageAlternates) && {
      alternates: {
        ...(path && { canonical: path }),
        ...(languageAlternates && { languages: languageAlternates }),
        ...(feed && { types: { 'application/rss+xml': [feed] } }),
      },
    }),
    openGraph: article
      ? {
          ...openGraph,
          type: 'article',
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          section: article.section,
          tags: article.tags,
        }
      : { ...openGraph, type: ogType },
    twitter: {
      card: 'summary_large_image',
      title,
      description: socialDescription,
      images: [image],
    },
  };
}
