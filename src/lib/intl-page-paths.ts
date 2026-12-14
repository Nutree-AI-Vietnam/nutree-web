import { INTL_LANGUAGES, isIntlLanguage, type HomeLanguage } from './intl-languages';
import { indexedLanguageAlternates } from './noindex-locales';
import { INTL_LEGAL_SLUGS, INTL_SUBPAGE_SLUGS, type IntlLegalSlug } from './intl-pages/types';

/**
 * The twelve page families published in all seven languages: the seven policies, the FAQ, the
 * account-deletion page, Why Nutree, Science & Sources and Contact. Vietnamese keeps `/<slug>`,
 * English is `/en/<slug>`, the rest `/<lang>/<slug>`.
 */
export const PAGE_FAMILIES = INTL_SUBPAGE_SLUGS;
export type PageFamily = (typeof PAGE_FAMILIES)[number];

export function isPageFamily(value: string | null | undefined): value is PageFamily {
  return PAGE_FAMILIES.some((family) => family === value);
}

export function isIntlLegalSlug(value: string | null | undefined): value is IntlLegalSlug {
  return INTL_LEGAL_SLUGS.some((slug) => slug === value);
}

/** URL of one page family in one language. */
export function pageFamilyPath(family: PageFamily, language: HomeLanguage): string {
  if (language === 'vi') return `/${family}`;
  return `/${language}/${family}`;
}

/** hreflang map for one page family. x-default stays on the Vietnamese URL. Noindexed locales are omitted. */
export function pageFamilyAlternates(family: PageFamily): Record<string, string> {
  return indexedLanguageAlternates({
    vi: pageFamilyPath(family, 'vi'),
    en: pageFamilyPath(family, 'en'),
    ...Object.fromEntries(INTL_LANGUAGES.map((language) => [language, pageFamilyPath(family, language)])),
    'x-default': pageFamilyPath(family, 'vi'),
  });
}

/**
 * Which family and language a path belongs to, e.g. `/privacy` → privacy/vi, `/de/terms` → terms/de.
 * Anything else, including `/es`, `/en/blog` and `/es/tdee-calculator`, returns undefined.
 */
export function pageFamilyFromPath(
  pathname: string | null | undefined,
): { family: PageFamily; language: HomeLanguage } | undefined {
  if (!pathname) return undefined;
  const segments = pathname.split('?')[0].split('#')[0].replace(/\/$/, '').slice(1).split('/');
  if (segments.length === 1) {
    return isPageFamily(segments[0]) ? { family: segments[0], language: 'vi' } : undefined;
  }
  if (segments.length !== 2) return undefined;
  const [prefix, slug] = segments;
  if (!isPageFamily(slug)) return undefined;
  if (prefix === 'en') return { family: slug, language: 'en' };
  return isIntlLanguage(prefix) ? { family: slug, language: prefix } : undefined;
}
