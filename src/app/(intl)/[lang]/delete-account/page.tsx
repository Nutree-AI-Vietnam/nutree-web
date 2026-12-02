import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DeleteAccountArticle } from '@/components/account/DeleteAccountArticle';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { pageFamilyAlternates, pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_PAGES } from '@/lib/intl-pages';
import { createPageMetadata } from '@/lib/seo';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  const copy = INTL_PAGES[lang].deleteAccount;
  return createPageMetadata({
    title: `${copy.title} | Nutree`,
    description: copy.description,
    path: pageFamilyPath('delete-account', lang),
    ogLocale: INTL_OG_LOCALE[lang],
    languages: pageFamilyAlternates('delete-account'),
  });
}

export default async function IntlDeleteAccountPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <DeleteAccountArticle locale={lang} />;
}
