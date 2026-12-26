import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AffiliatePage } from '@/components/affiliate/AffiliatePage';
import {
  AFFILIATE_ALTERNATES,
  AFFILIATE_COPY,
  AFFILIATE_INTL_LANGUAGES,
  AFFILIATE_PATH,
  isAffiliateIntlLanguage,
} from '@/lib/affiliate-content';
import { INTL_OG_LOCALE } from '@/lib/intl-languages';
import { createPageMetadata } from '@/lib/seo';

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return AFFILIATE_INTL_LANGUAGES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isAffiliateIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: AFFILIATE_COPY[lang].metaTitle,
    description: AFFILIATE_COPY[lang].metaDescription,
    path: AFFILIATE_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: AFFILIATE_ALTERNATES,
  });
}

export default async function IntlAffiliatePage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isAffiliateIntlLanguage(lang)) notFound();
  return <AffiliatePage language={lang} />;
}
