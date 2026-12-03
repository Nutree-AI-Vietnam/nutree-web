'use client';

import Link from 'next/link';
import { BoCongThuongBadge } from '@/components/ui/BoCongThuongBadge';
import { Logo } from '@/components/ui/Logo';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { LEGAL_COMPANY, LEGAL_LINKS } from '@/lib/legal-company';
import { HOME_LANGUAGE_LINKS, htmlLang, isIntlLanguage } from '@/lib/intl-languages';
import { pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_PAGES_UI } from '@/lib/intl-pages-ui';
import { INTL_LEGAL_SLUGS } from '@/lib/intl-pages/types';
import { useLocale } from '@/lib/locale-context';
import { calculatorName } from '@/lib/calculator-content';
import { ALL_TOOLS_LABEL } from '@/lib/calculator-labels';
import { CALCULATOR_PATHS, toolsIndexPath, type CalculatorTool } from '@/lib/calculator-tools';
import { COMPARE_LINK_LABEL } from '@/lib/compare/link-labels';
import { compareIndexAvailable, compareIndexPath } from '@/lib/compare/registry';

import { openCookieConsent } from '@/lib/cookie-consent-store';
import { privacyAwareHref, privacyPath } from '@/lib/privacy-path';
import { getNavHref } from '@/lib/translations';

/** The footer names four tools and links the index for the rest, so it stays short as tools are added. */
const FOOTER_TOOLS: readonly CalculatorTool[] = ['tdee', 'calorie-deficit', 'bmi', 'protein'];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, locale, language, intlHome } = useLocale();
  const legalLocale = locale === 'vi' ? 'vi' : 'en';
  const companyName = legalLocale === 'vi' ? LEGAL_COMPANY.legalName : LEGAL_COMPANY.legalNameEn;
  const taxIssuedPlace =
    legalLocale === 'vi' ? LEGAL_COMPANY.taxIssuedPlace : LEGAL_COMPANY.taxIssuedPlaceEn;
  const address = legalLocale === 'vi' ? LEGAL_COMPANY.address : LEGAL_COMPANY.addressEn;
  // The five other languages have their own policy pages; Vietnamese and English use the existing URLs.
  const intlUi = isIntlLanguage(language) ? INTL_PAGES_UI[language] : undefined;
  const policyLinks = intlUi
    ? INTL_LEGAL_SLUGS.map((slug) => ({ href: pageFamilyPath(slug, language), label: intlUi.legalLinks[slug] }))
    : LEGAL_LINKS.map((item) => ({ href: privacyAwareHref(item.href, legalLocale), label: item.label[legalLocale] }));
  const faqHref = intlUi ? pageFamilyPath('faq', language) : privacyAwareHref('/faq', locale);
  const deleteAccountHref = intlUi
    ? pageFamilyPath('delete-account', language)
    : locale === 'en'
      ? '/en/delete-account'
      : '/delete-account';
  const privacyHref = intlUi ? pageFamilyPath('privacy', language) : privacyPath(locale);
  const termsHref = intlUi ? pageFamilyPath('terms', language) : privacyAwareHref('/terms', locale);
  const usageHref = intlUi ? pageFamilyPath('usage', language) : privacyAwareHref('/usage', locale);
  const cancellationHref = intlUi
    ? pageFamilyPath('cancellation', language)
    : privacyAwareHref('/cancellation', locale);
  const usageLabel = intlUi ? intlUi.legalLinks.usage : legalLocale === 'vi' ? 'Chính sách sử dụng' : 'Usage';
  const cancellationLabel = intlUi
    ? intlUi.legalLinks.cancellation
    : legalLocale === 'vi'
      ? 'Hủy & hoàn tiền'
      : 'Cancellation';

  return (
    <footer lang={htmlLang(language)} className="border-t border-border/40 bg-gradient-to-b from-background to-primary-forest/[0.03]">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.95fr] lg:gap-12">
          <div className="space-y-4">
            <Logo size="md" linkHome={false} />
            <p className="max-w-sm text-sm leading-relaxed text-muted">{t.footer.description}</p>
            <a
              href={`mailto:${LEGAL_COMPANY.email}`}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary-forest underline-offset-4 transition-colors hover:text-primary-teal hover:underline"
            >
              {LEGAL_COMPANY.email}
            </a>
            <StoreBadges size="sm" />
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary-forest/65">
              {t.footer.companyInfo}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-foreground">{companyName}</p>
              <p>
                <span className="text-foreground/80">{t.footer.taxId}:</span> {LEGAL_COMPANY.taxId}
              </p>
              <p>
                <span className="text-foreground/80">{t.footer.taxIssuedDate}:</span>{' '}
                {LEGAL_COMPANY.taxIssuedDate}
              </p>
              <p>
                <span className="text-foreground/80">{t.footer.taxIssuedPlace}:</span>{' '}
                {taxIssuedPlace}
              </p>
              <p className="max-w-xs">{address}</p>
            </div>
            <BoCongThuongBadge alt={t.footer.bctBadgeAlt} className="mt-5" />
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary-forest/65">
              {legalLocale === 'vi' ? 'Chính sách' : 'Policies'}
            </h2>
            <nav
              aria-label={intlUi ? intlUi.legalPolicies : legalLocale === 'vi' ? 'Chính sách pháp lý' : 'Legal policies'}
              className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-muted sm:grid-cols-2 lg:grid-cols-1"
            >
              {policyLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={pageFamilyPath('contact', language)}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {t.footer.contact}
              </Link>
              <Link
                href={pageFamilyPath('research', language)}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {t.footer.research}
              </Link>
              <Link
                href={faqHref}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {t.footer.faq}
              </Link>
              <Link
                href={deleteAccountHref}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {t.footer.deleteAccount}
              </Link>
              <button
                type="button"
                className="min-h-12 text-left text-sm font-semibold text-primary-forest underline-offset-4 hover:underline"
                onClick={() => openCookieConsent()}
              >
                {t.footer.cookieChoices}
              </button>
              <Link
                href={toolsIndexPath(language)}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {ALL_TOOLS_LABEL[language]}
              </Link>
              {compareIndexAvailable(language) && (
                <Link
                  href={compareIndexPath(language)}
                  className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
                >
                  {COMPARE_LINK_LABEL[language]}
                </Link>
              )}
              {FOOTER_TOOLS.map((tool) => (
                <Link
                  key={tool}
                  href={CALCULATOR_PATHS[tool][language]}
                  className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
                >
                  {calculatorName(tool, language)}
                </Link>
              ))}
              <Link
                href={pageFamilyPath('why', language)}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {t.footer.why}
              </Link>
              <Link
                href={getNavHref('/blog', locale, intlHome)}
                className="min-h-9 inline-flex items-center transition-colors hover:text-primary-forest"
              >
                {t.footer.blog}
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/40 pt-8 text-sm text-muted md:flex-row md:items-center">
          <div className="space-y-1">
            <p>
              &copy; {currentYear} {t.footer.copyright}
            </p>
            <p className="text-xs">
              Powered by{' '}
              <a
                href="https://platform.fatsecret.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                fatsecret Platform API
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs md:justify-end">
            <Link href={privacyHref} className="hover:text-foreground">
              {t.footer.privacyPolicy}
            </Link>
            <Link href={termsHref} className="hover:text-foreground">
              {t.footer.termsOfService}
            </Link>
            <Link href={usageHref} className="hover:text-foreground">
              {usageLabel}
            </Link>
            <Link href={cancellationHref} className="hover:text-foreground">
              {cancellationLabel}
            </Link>
          </div>
        </div>
      </div>
      {/* Plain links, so every page points crawlers at each language's home page. */}
      <nav
        aria-label="Languages"
        className="container mx-auto flex flex-wrap justify-center gap-x-5 gap-y-2 px-4 pb-8 text-xs text-muted"
      >
        {HOME_LANGUAGE_LINKS.map(({ code, href, name }) => (
          <a
            key={code}
            href={href}
            hrefLang={code}
            lang={htmlLang(code)}
            aria-current={code === language ? 'true' : undefined}
            className={code === language ? 'font-semibold text-foreground' : 'hover:text-foreground'}
          >
            {name}
          </a>
        ))}
      </nav>
    </footer>
  );
}
