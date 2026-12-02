import Image from 'next/image';
import Link from 'next/link';
import type { LegalPageContent, LegalSection } from '@/lib/legal-content';
import { LEGAL_LINKS } from '@/lib/legal-company';
import { homePath } from '@/lib/home-language';
import { htmlLang, INTL_HOME_PATH, isIntlLanguage, type HomeLanguage, type IntlLanguage } from '@/lib/intl-languages';
import { INTL_LEGAL_SLUGS, type IntlLegalSlug, type IntlPagesUi } from '@/lib/intl-pages/types';
import { localizedPublicHref, privacyAwareHref, sameSiteAppPath } from '@/lib/privacy-path';
import type { Locale } from '@/lib/translations';

type LegalPageViewProps = {
  page: LegalPageContent;
  siblingHref: '/privacy' | '/terms';
  siblingKey: 'privacy' | 'terms';
} & (
  | { locale: Locale; ui?: undefined; slug?: undefined }
  // The five other languages bring their own labels and the policy's slug, for the link to the English page.
  | { locale: IntlLanguage; ui: IntlPagesUi; slug: IntlLegalSlug }
);

/** The wording and links around the policy text, which depend on the language. */
function pageChrome(locale: HomeLanguage, siblingHref: '/privacy' | '/terms', ui?: IntlPagesUi) {
  if (isIntlLanguage(locale) && ui) {
    return {
      home: INTL_HOME_PATH[locale],
      effectiveDate: ui.effectiveDate,
      lastUpdated: ui.lastUpdated,
      version: ui.version,
      legalPolicies: ui.legalPolicies,
      policyLinks: INTL_LEGAL_SLUGS.map((slug) => ({ href: `/${locale}/${slug}`, label: ui.legalLinks[slug] })),
      siblingHref: `/${locale}${siblingHref}`,
      // The translators already wrote internal links as /<lang>/…, so they are not rewritten.
      rewriteLocale: undefined,
    };
  }
  const siteLocale: Locale = locale === 'vi' ? 'vi' : 'en';
  return {
    home: homePath(siteLocale),
    effectiveDate: siteLocale === 'vi' ? 'Ngày hiệu lực' : 'Effective Date',
    lastUpdated: siteLocale === 'vi' ? 'Cập nhật lần cuối' : 'Last Updated',
    version: siteLocale === 'vi' ? 'Phiên bản' : 'Version',
    legalPolicies: siteLocale === 'vi' ? 'Các chính sách pháp lý' : 'Legal policies',
    policyLinks: LEGAL_LINKS.map((item) => ({
      href: privacyAwareHref(item.href, siteLocale),
      label: item.label[siteLocale],
    })),
    siblingHref: privacyAwareHref(siblingHref, siteLocale),
    rewriteLocale: siteLocale,
  };
}

/**
 * Presentational legal page. Callers pass one language's existing copy; this file does not store policy text.
 * `locale` is the page's language: Vietnamese or English, or one of the five others with its `ui` labels.
 */
export function LegalPageView({ page, locale, siblingKey, siblingHref, ui, slug }: LegalPageViewProps) {
  const chrome = pageChrome(locale, siblingHref, ui);
  return (
    <main lang={htmlLang(locale)} className="min-h-screen bg-gradient-to-br from-white via-white to-primary-teal/5">
      <div className="container mx-auto max-w-3xl px-4 pb-20 pt-28 md:pt-32">
        <Link href={chrome.home} className="mb-8 inline-flex text-sm font-medium text-primary-forest hover:text-primary-teal">
          {page.backHome}
        </Link>

        <header className="mb-12 border-b border-border/50 pb-8">
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">{page.title}</h1>
          <p className="mt-3 text-muted">{page.description}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
            <span><strong>{chrome.effectiveDate}:</strong> {page.effectiveDate}</span>
            <span><strong>{chrome.lastUpdated}:</strong> {page.updatedDate}</span>
            <span><strong>{chrome.version}:</strong> {page.version}</span>
          </div>
          {ui && slug ? (
            <p className="mt-4 text-sm text-muted/80">
              {ui.translationNotice}{' '}
              <Link href={`/en/${slug}`} hrefLang="en" className="text-primary-forest underline-offset-2 hover:text-primary-teal hover:underline">
                {ui.englishVersion}
              </Link>
            </p>
          ) : null}
        </header>

        <TableOfContents page={page} />

        <div className="space-y-10 text-muted">
          {page.sections.map((section, index) => (
            <LegalSectionView
              key={section.title}
              index={index + 1}
              section={section}
              headers={page.tableHeaders}
              rewriteLocale={chrome.rewriteLocale}
            />
          ))}
        </div>

        <nav
          aria-label={chrome.legalPolicies}
          className="mt-14 rounded-xl border border-border/50 bg-white/50 p-5"
        >
          <h2 className="font-display mb-3 text-sm font-semibold text-foreground">
            {chrome.legalPolicies}
          </h2>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {chrome.policyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-primary-forest hover:text-primary-teal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <footer className="mt-16 border-t border-border/50 pt-8 text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} {page.copyright}</p>
          <p className="mt-2">
            <Link href={chrome.siblingHref} className="text-primary-forest hover:text-primary-teal">
              {page.links[siblingKey]}
            </Link>
            <span className="mx-2">|</span>
            <Link href={chrome.home} className="text-primary-forest hover:text-primary-teal">{page.home}</Link>
          </p>
        </footer>
      </div>
    </main>
  );
}

function TableOfContents({ page }: { page: LegalPageContent }) {
  return (
    <nav className="mb-12 rounded-xl border border-border/50 bg-white/50 p-6">
      <h2 className="mb-4 font-display font-semibold text-foreground">{page.toc}</h2>
      <ol className="grid list-inside list-decimal gap-2 text-sm text-muted md:grid-cols-2">
        {page.sections.map((section, index) => (
          <li key={section.title}>
            <a href={`#section-${index + 1}`} className="hover:text-primary-forest">{section.title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function LegalSectionView({ index, section, headers, rewriteLocale }: { index: number; section: LegalSection; headers?: [string, string, string]; rewriteLocale?: Locale }) {
  return (
    <section id={`section-${index}`} className="scroll-mt-8">
      <h2 className="mb-4 flex items-center gap-3 font-display text-xl font-semibold text-foreground">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-forest/10 text-sm font-bold text-primary-forest">{index}</span>
        {section.title}
      </h2>
      <div className="space-y-4 pl-11">
        {section.body?.map((paragraph) => (
          <p key={paragraph}>
            <RichLegalText text={paragraph} rewriteLocale={rewriteLocale} />
          </p>
        ))}
        {section.images?.map((image) => (
          <figure key={image.src} className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-md bg-[#F4F7F6]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-contain p-3"
                sizes="(max-width: 768px) 100vw, 28rem"
              />
            </div>
            {image.caption ? (
              <figcaption className="border-t border-border/50 px-4 py-3 text-sm text-muted">
                {image.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
        {section.table && headers && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-border">
                  {headers.map((header) => <th key={header} className="px-4 py-3 text-left text-foreground">{header}</th>)}
                </tr>
              </thead>
              <tbody>
                {section.table.map(([service, purpose, data]) => (
                  <tr key={service} className="border-b border-border/50">
                    <td className="px-4 py-3 font-medium text-foreground">{service}</td>
                    <td className="px-4 py-3">{purpose}</td>
                    <td className="px-4 py-3">{data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Renders markdown-style [label](href) plus bare emails and https URLs as links. Internal links
 * follow the English URL map when `rewriteLocale` is 'en'; without it they stay as written.
 */
function RichLegalText({ text, rewriteLocale }: { text: string; rewriteLocale?: Locale }) {
  const linkClass = 'text-primary-forest underline-offset-2 hover:text-primary-teal hover:underline';
  // Split on [label](href), emails, and https URLs while keeping delimiters
  const tokenPattern =
    /(\[[^\]]+\]\([^)]+\)|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|https?:\/\/[^\s)]+)/g;
  const parts = text.split(tokenPattern).filter((part) => part.length > 0);

  return (
    <>
      {parts.map((part, i) => {
        const md = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (md) {
          const [, label, href] = md;
          const sourcePath = sameSiteAppPath(href);
          const internal = !sourcePath
            ? null
            : rewriteLocale
              ? sameSiteAppPath(localizedPublicHref(href, rewriteLocale))
              : sourcePath;
          if (internal) {
            return (
              <Link key={`${i}-${internal}`} href={internal} className={linkClass}>
                {label}
              </Link>
            );
          }
          return (
            <a
              key={`${i}-${href}`}
              href={href}
              className={linkClass}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {label}
            </a>
          );
        }
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
          return (
            <a key={`${i}-${part}`} href={`mailto:${part}`} className={linkClass}>
              {part}
            </a>
          );
        }
        if (/^https?:\/\//.test(part)) {
          return (
            <a
              key={`${i}-${part}`}
              href={part}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              {part.replace(/^https?:\/\//, '')}
            </a>
          );
        }
        return <span key={`${i}-${part.slice(0, 12)}`}>{part}</span>;
      })}
    </>
  );
}
