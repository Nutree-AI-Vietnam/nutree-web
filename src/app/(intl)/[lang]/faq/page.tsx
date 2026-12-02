import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FaqPageClient } from '@/app/(vi)/faq/faq-page-client';
import { JsonLd } from '@/components/seo/JsonLd';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { pageFamilyAlternates, pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_PAGES } from '@/lib/intl-pages';
import { createPageMetadata } from '@/lib/seo';
import { faqStructuredData } from '@/lib/structured-data';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  const { faq } = INTL_PAGES[lang];
  return createPageMetadata({
    title: `${faq.pageTitle} | Nutree`,
    description: faq.pageDescription,
    path: pageFamilyPath('faq', lang),
    ogLocale: INTL_OG_LOCALE[lang],
    languages: pageFamilyAlternates('faq'),
  });
}

export default async function IntlFaqPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  const { faq } = INTL_PAGES[lang];
  return (
    <>
      <JsonLd data={faqStructuredData(lang, faq)} />
      <FaqPageClient intl={{ language: lang, faq }} />
    </>
  );
}
