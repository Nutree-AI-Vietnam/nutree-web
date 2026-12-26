import { BLOG_LOCALE_LIST, BLOG_LOCALES } from './blog-locales';
import { calculatorFromPath, toolsIndexFromPath } from './calculator-tools';
import { HOME_PATH } from './home-language';
import { INTL_HOME_PATH, INTL_LANGUAGES } from './intl-languages';
import { MEAL_PLAN_PATH } from './meal-plan';

export type StorePageType = 'home' | 'blog' | 'calculator' | 'other';

export type StorePlatform = 'app_store' | 'google_play';

/** Minimal `closest` surface so placement can be unit-tested without a browser DOM. */
export interface PlacementNode {
  closest(selector: string): { getAttribute(name: string): string | null } | null;
}

function cleanPathname(pathname: string): string {
  const path = pathname.split('?')[0]?.split('#')[0] ?? '';
  if (!path) return '/';
  return path.length > 1 ? path.replace(/\/$/, '') : path;
}

function isBlogPath(path: string): boolean {
  if (path === '/blog' || path.startsWith('/blog/')) return true;
  return BLOG_LOCALE_LIST.some((locale) => {
    const blogPath = BLOG_LOCALES[locale].path;
    return path === blogPath || path.startsWith(`${blogPath}/`);
  });
}

function isCalculatorPath(path: string): boolean {
  if (calculatorFromPath(path) || toolsIndexFromPath(path)) return true;
  if (path === MEAL_PLAN_PATH || path === '/cong-cu' || path === '/tools') return true;
  return path.endsWith('/tools');
}

function isHomePath(path: string): boolean {
  if (path === HOME_PATH.vi || path === HOME_PATH.en) return true;
  return INTL_LANGUAGES.some((language) => path === INTL_HOME_PATH[language]);
}

/** Page family for a `store_link_click` event, from the current pathname. */
export function pageTypeFromPathname(pathname: string): StorePageType {
  const path = cleanPathname(pathname);
  if (isHomePath(path)) return 'home';
  if (isBlogPath(path)) return 'blog';
  if (isCalculatorPath(path)) return 'calculator';
  return 'other';
}

/**
 * CTA placement for a store badge click. An explicit `data-cta-placement` wins; otherwise
 * header and footer resolve from the surrounding landmark.
 */
export function placementFromAnchor(anchor: PlacementNode): string {
  const placed = anchor.closest('[data-cta-placement]')?.getAttribute('data-cta-placement');
  if (placed) return placed;
  if (anchor.closest('header')) return 'header';
  if (anchor.closest('footer')) return 'footer';
  return 'unknown';
}

export function localeFromDocumentLang(lang: string | null | undefined): string {
  return lang || 'en';
}
