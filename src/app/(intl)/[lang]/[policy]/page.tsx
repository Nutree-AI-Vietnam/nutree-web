import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalPageView } from '@/components/legal/LegalPageView';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { isIntlLegalSlug, pageFamilyAlternates, pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_LEGAL_SLUGS, INTL_PAGES } from '@/lib/intl-pages';
import { createPageMetadata } from '@/lib/seo';

type Params = Promise<{ lang: string; policy: string }>;

// The seven policies only. /es/blog and the like are not pages in these languages.
export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_LEGAL_SLUGS.map((policy) => ({ policy }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, policy } = await params;
  if (!isIntlLanguage(lang) || !isIntlLegalSlug(policy)) return {};
  const page = INTL_PAGES[lang].legal[policy];
  return createPageMetadata({
    title: `${page.title} | Nutree`,
    description: page.description,
    path: pageFamilyPath(policy, lang),
    ogLocale: INTL_OG_LOCALE[lang],
    languages: pageFamilyAlternates(policy),
  });
}

export default async function IntlLegalPage({ params }: { params: Params }) {
  const { lang, policy } = await params;
  if (!isIntlLanguage(lang) || !isIntlLegalSlug(policy)) notFound();
  const { legal, ui } = INTL_PAGES[lang];
  return (
    <LegalPageView
      page={legal[policy]}
      locale={lang}
      ui={ui}
      slug={policy}
      siblingHref={policy === 'privacy' ? '/terms' : '/privacy'}
      siblingKey={policy === 'privacy' ? 'terms' : 'privacy'}
    />
  );
}
