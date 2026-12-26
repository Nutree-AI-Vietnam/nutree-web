import {
  calculatorFromPath,
  CALCULATOR_PATHS,
  CALCULATOR_TOOLS,
  toolsIndexFromPath,
  TOOLS_INDEX_PATHS,
} from './calculator-tools';
import { CALORIE_SCANNER_PATH, calorieScannerFromPath } from './calorie-scanner-content';
import { EMAIL_QUIZ_BASE_PATH } from './email-quiz-content';
import { EDITORIAL_PATH, editorialFromPath } from './editorial-paths';
import { aboutFromPath, ABOUT_PATH } from './about-content';
import { affiliateFromPath, AFFILIATE_PATH } from './affiliate-content';
import { embedLandingFromPath, EMBED_LANDING_PATH } from './embed-landing-content';
import { compareFromPath, compareIndexFromPath, compareSwitchTarget } from './compare/registry';
import { HOME_PATH } from './home-language';
import { BLOG_LOCALES } from './blog-locales';
import { intlLanguageFromPath, isIntlBlogLanguage } from './intl-languages';
import { pageFamilyFromPath, pageFamilyPath } from './intl-page-paths';
import { PRIVACY_PATH } from './privacy-path';
import type { Locale } from './translations';

/**
 * Locale implied by the URL.
 * `/` is Vietnamese and `/en` is English. Blog and privacy follow the same split.
 * `/privacy` is intentionally not listed: it keeps the stored language choice.
 */
export function getRouteLocale(pathname: string | null): Locale | undefined {
  if (!pathname) return undefined;
  if (
    pathname === HOME_PATH.en ||
    pathname === ABOUT_PATH.en ||
    pathname === AFFILIATE_PATH.en ||
    pathname === EDITORIAL_PATH.en ||
    pathname === EMBED_LANDING_PATH.en
  ) {
    return 'en';
  }
  if (pathname === PRIVACY_PATH.en || pathname.startsWith(`${PRIVACY_PATH.en}/`)) return 'en';
  // The twelve page families that exist in all seven languages: /en/terms, /en/faq, /en/why, …
  if (pageFamilyFromPath(pathname)?.language === 'en') return 'en';
  if (pathname === '/en/blog' || pathname.startsWith('/en/blog/')) return 'en';
  if (pathname === '/en/calories' || pathname.startsWith('/en/calories/')) return 'en';
  if (pathname === CALORIE_SCANNER_PATH.en) return 'en';
  if (calculatorFromPath(pathname)?.language === 'en') return 'en';
  if (toolsIndexFromPath(pathname) === 'en') return 'en';
  if (compareFromPath(pathname)?.language === 'en' || compareIndexFromPath(pathname) === 'en') return 'en';
  if (
    pathname === HOME_PATH.vi ||
    pathname === ABOUT_PATH.vi ||
    pathname === AFFILIATE_PATH.vi ||
    pathname === EDITORIAL_PATH.vi ||
    pathname === EMBED_LANDING_PATH.vi
  ) {
    return 'vi';
  }
  if (pathname === '/blog' || pathname.startsWith('/blog/')) return 'vi';
  if (pathname === '/delete-account') return 'vi';
  if (pathname === CALORIE_SCANNER_PATH.vi) return 'vi';
  if (pathname === '/thuc-don-giam-can' || pathname.startsWith('/thuc-don-giam-can/')) return 'vi';
  if (pathname === '/bang-calo-mon-viet') return 'vi';
  if (pathname === '/ngan-sach-calo-tuan' || pathname === '/bao-cao-an-uong-2026') return 'vi';
  if (pathname === '/calo' || pathname.startsWith('/calo/')) return 'vi';
  if (pathname.startsWith(`${EMAIL_QUIZ_BASE_PATH}/`)) return 'vi';
  if (calculatorFromPath(pathname)?.language === 'vi') return 'vi';
  if (toolsIndexFromPath(pathname) === 'vi') return 'vi';
  if (compareFromPath(pathname)?.language === 'vi' || compareIndexFromPath(pathname) === 'vi') return 'vi';
  return undefined;
}

/** Pages that have a twin URL in the other language. Cookie-only pages are absent. */
const LANGUAGE_PAIRS: Array<readonly [string, string]> = [
  ['/', '/en'],
  ['/privacy', '/en/privacy'],
  ['/terms', '/en/terms'],
  ['/usage', '/en/usage'],
  ['/pricing', '/en/pricing'],
  ['/payment', '/en/payment'],
  ['/cancellation', '/en/cancellation'],
  ['/complaints', '/en/complaints'],
  ['/faq', '/en/faq'],
  ['/blog', '/en/blog'],
  ['/calo', '/en/calories'],
  ['/delete-account', '/en/delete-account'],
  ['/why', '/en/why'],
  ['/research', '/en/research'],
  ['/contact', '/en/contact'],
  [ABOUT_PATH.vi, ABOUT_PATH.en],
  [AFFILIATE_PATH.vi, AFFILIATE_PATH.en],
  [EMBED_LANDING_PATH.vi, EMBED_LANDING_PATH.en],
  [EDITORIAL_PATH.vi, EDITORIAL_PATH.en],
  [CALORIE_SCANNER_PATH.vi, CALORIE_SCANNER_PATH.en],
  [TOOLS_INDEX_PATHS.vi, TOOLS_INDEX_PATHS.en],
  ...CALCULATOR_TOOLS.map((tool) => [CALCULATOR_PATHS[tool].vi, CALCULATOR_PATHS[tool].en] as const),
];

function withoutTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname;
}

/**
 * Where the language control should go. Blog posts without a twin fall back to that language's
 * blog home. Pages with no English URL stay put so a reload can follow the cookie.
 */
export function languageSwitchHref(pathname: string, target: Locale): string {
  const path = withoutTrailingSlash(pathname.split('?')[0].split('#')[0] || '/');
  const intlLanguage = intlLanguageFromPath(path);
  if (intlLanguage) {
    // A blog page has no Vietnamese or English twin of its own: lead to that blog's index.
    if (isIntlBlogLanguage(intlLanguage) && path.startsWith(BLOG_LOCALES[intlLanguage].path)) {
      return target === 'en' ? BLOG_LOCALES.en.path : BLOG_LOCALES.vi.path;
    }
    const comparison = compareSwitchTarget(path, target);
    if (comparison) return comparison;
    if (calorieScannerFromPath(path)) return CALORIE_SCANNER_PATH[target];
    if (editorialFromPath(path)) return EDITORIAL_PATH[target];
    const about = aboutFromPath(path);
    if (about) return ABOUT_PATH[target];
    const affiliate = affiliateFromPath(path);
    if (affiliate) return AFFILIATE_PATH[target];
    const embedLanding = embedLandingFromPath(path);
    if (embedLanding) return EMBED_LANDING_PATH[target];
    const calculator = calculatorFromPath(path);
    if (calculator) return CALCULATOR_PATHS[calculator.tool][target];
    if (toolsIndexFromPath(path)) return TOOLS_INDEX_PATHS[target];
    const page = pageFamilyFromPath(path);
    if (page) return pageFamilyPath(page.family, target);
    return target === 'en' ? HOME_PATH.en : HOME_PATH.vi;
  }
  // A comparison page has a twin only in the languages the competitor has a page in.
  if (compareFromPath(path) || compareIndexFromPath(path)) {
    return compareSwitchTarget(path, target) ?? (target === 'en' ? HOME_PATH.en : HOME_PATH.vi);
  }
  for (const [vi, en] of LANGUAGE_PAIRS) {
    if (path === vi || path === en) return target === 'en' ? en : vi;
  }
  if (path.startsWith('/en/blog/')) return target === 'vi' ? '/blog' : path;
  if (path.startsWith('/blog/')) return target === 'en' ? '/en/blog' : path;
  if (path === '/en' || path.startsWith('/en/')) return target === 'vi' ? path.slice(3) || '/' : path;
  return path;
}

/** Unlocked pages follow the saved language, so their HTML must not be shared across cookies. */
export function pageLanguageDependsOnCookie(pathname: string): boolean {
  if (intlLanguageFromPath(pathname)) return false;
  return getRouteLocale(pathname) === undefined;
}
