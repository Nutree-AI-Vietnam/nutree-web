import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WhyNutreeContent } from '@/app/(vi)/why/content';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { pageFamilyAlternates, pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_PAGES } from '@/lib/intl-pages';
import { createPageMetadata } from '@/lib/seo';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  const page = INTL_PAGES[lang].why;
  return createPageMetadata({
    title: page.title,
    description: page.description,
    path: pageFamilyPath('why', lang),
    ogType: 'article',
    ogLocale: INTL_OG_LOCALE[lang],
    languages: pageFamilyAlternates('why'),
  });
}

export default async function IntlWhyPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <WhyNutreeContent copy={INTL_PAGES[lang].why.copy} />;
}
