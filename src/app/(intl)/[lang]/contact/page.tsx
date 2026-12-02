import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactPageClient } from '@/app/(vi)/contact/contact-page-client';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { pageFamilyAlternates, pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_PAGES } from '@/lib/intl-pages';
import { createPageMetadata } from '@/lib/seo';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  const page = INTL_PAGES[lang].contact;
  return createPageMetadata({
    title: page.title,
    description: page.description,
    path: pageFamilyPath('contact', lang),
    ogLocale: INTL_OG_LOCALE[lang],
    languages: pageFamilyAlternates('contact'),
  });
}

export default async function IntlContactPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <ContactPageClient copy={INTL_PAGES[lang].contact.copy} />;
}
