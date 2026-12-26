import type { HomeLanguage } from './intl-languages';

export const SITE_CONFIG = {
  name: 'Nutree',
  tagline: 'Not another calorie counter. An AI Nutrition Assistant that adapts.',
  description: 'Not another calorie counter. Nutree is an AI Nutrition Assistant that adapts your daily targets, plans meals, and tracks every macro automatically.',
  url: 'https://nutreeai.com',
  // Home hero "Get started" target; the quiz lives on its own subdomain.
  // The quiz negotiates its own language. This host-only cookie is not sent there.
  quizUrl: 'https://quiz.nutreeai.com',
  // Verified 2026-11-06: GET /survey/en is 200 with html lang=en and data-funnel-locale=en
  // even when Accept-Language is vi-VN. /en on the quiz host is 404. ?lang= is not a locale switch.
  quizEnglishUrl: 'https://quiz.nutreeai.com/survey/en',
  supportEmail: 'support@nutreeai.com',
  stores: {
    // Id only, no storefront and no name slug. On iPhone/iPad the App Store app opens it in the
    // visitor's own storefront (their Apple ID's country); on the web Apple redirects it to the
    // visitor's country. A renamed listing keeps working, since only the id is in the link.
    appStore: 'https://apps.apple.com/app/id6751159552',
    // No `gl` (country) and no `hl` (language): Play then shows the listing of the visitor's own
    // country and language, from their Google account or, signed out, their location.
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nutreeai.mobile',
  },
  social: {
    facebookMessenger: 'https://m.me/1019820571221637',
    tiktok: 'https://www.tiktok.com/@nutree.ai',
  },
} as const;

/**
 * Store listing figures, read from the listings themselves on 2026-12-02: App Store Vietnam
 * (itunes.apple.com/lookup?id=6751159552&country=vn) shows 4.7 from 4,629 ratings, and Google Play
 * shows 4.7. The home page shows `value`; the structured data also carries the App Store count.
 * Re-read both listings before changing either number.
 */
export const STORE_RATING = {
  value: '4.7',
  appStoreRatingCount: 4629,
  readOn: '2026-12-02',
} as const;

/** Set to true to re-enable public quiz.nutreeai.com CTAs across the marketing site. */
export const SHOW_QUIZ_CTA = false;

/** English quiz entry is an explicit path. Vietnamese keeps the quiz root, which the quiz localizes itself. */
export function quizEntryUrl(locale: 'vi' | 'en'): string {
  return locale === 'en' ? SITE_CONFIG.quizEnglishUrl : SITE_CONFIG.quizUrl;
}

// Root-relative anchors so the links also work from sub-pages like /faq.
export const NAV_LINKS = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#features', label: 'Features' },
  { href: '/blog', label: 'Blog' },
  { href: '/mua-goi', label: 'Purchase' },
  { href: '/#download', label: 'Download' },
] as const;

/**
 * `/mua-goi` is the Vietnam VietQR checkout page and only exists in VI/EN.
 * Showing it on non-Vietnamese locales sent visitors out of their chosen language,
 * so non-VI nav bars omit it cleanly.
 */
export function getVisibleNavLinks(language: HomeLanguage) {
  return language === 'vi' ? NAV_LINKS : NAV_LINKS.filter((link) => link.href !== '/mua-goi');
}
