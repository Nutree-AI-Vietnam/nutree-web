'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { homePath } from '@/lib/home-language';
import { htmlLang, INTL_HOME_PATH, type HomeLanguage, type IntlLanguage } from '@/lib/intl-languages';
import { privacyAwareHref, privacyPath } from '@/lib/privacy-path';
import { translations, type Locale, type TranslationStrings } from '@/lib/translations';
import { intlTranslations } from '@/lib/translations-intl';
import { FaqAccordion } from '@/components/sections/FaqAccordion';

/**
 * One of the five other languages. Its FAQ text comes from the server page rather than being
 * imported here, so the Vietnamese and English FAQ do not ship every language's pages.
 */
interface IntlFaq {
  language: IntlLanguage;
  faq: TranslationStrings['faq'];
}

export function FaqPageClient({ locale: forcedLocale, intl }: { locale?: Locale; intl?: IntlFaq } = {}) {
  const { locale: contextLocale, t: contextT } = useLocale();
  const locale = forcedLocale ?? contextLocale;
  const language: HomeLanguage = intl?.language ?? locale;
  // Home-page strings (footer labels, "back home") exist in each language; the FAQ text is passed in.
  const t = intl ? intlTranslations[intl.language] : forcedLocale ? translations[forcedLocale] : contextT;
  const faq = intl?.faq ?? t.faq;
  const homeHref = intl ? INTL_HOME_PATH[intl.language] : homePath(locale);
  const privacyHref = intl ? `/${intl.language}/privacy` : privacyPath(locale);
  const termsHref = intl ? `/${intl.language}/terms` : privacyAwareHref('/terms', locale);

  return (
    <main lang={htmlLang(language)} className="min-h-screen bg-gradient-to-br from-white via-white to-primary-teal/5">
      <div className="container mx-auto px-4 pb-20 pt-28 md:pt-32">
        <Link
          href={homeHref}
          aria-label={t.common.backHome}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary-forest transition-colors hover:text-primary-teal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-4 w-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          {t.common.backHome}
        </Link>

        <header className="mb-12 border-b border-border/50 pb-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-forest text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                {faq.pageTitle}
              </h1>
              <p className="text-muted">{faq.pageDescription}</p>
            </div>
          </div>
        </header>

        <FaqAccordion sections={faq.sections} />

        <footer className="mt-16 border-t border-border/50 pt-8 text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="mt-2">
            <Link href={privacyHref} className="text-primary-forest hover:text-primary-teal">
              {t.footer.privacyPolicy}
            </Link>
            <span className="mx-2">|</span>
            <Link href={termsHref} className="text-primary-forest hover:text-primary-teal">
              {t.footer.termsOfService}
            </Link>
            <span className="mx-2">|</span>
            <Link href={homeHref} className="text-primary-forest hover:text-primary-teal">
              {t.common.home}
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
