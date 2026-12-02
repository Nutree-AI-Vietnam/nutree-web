import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TdeeCalculatorPage } from '@/components/tools/TdeeCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { createPageMetadata } from '@/lib/seo';
import { TDEE_COPY, TDEE_LANGUAGE_ALTERNATES, TDEE_PATH } from '@/lib/tdee-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: TDEE_COPY[lang].metaTitle,
    description: TDEE_COPY[lang].metaDescription,
    path: TDEE_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: TDEE_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlTdeeCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <TdeeCalculatorPage language={lang} />;
}
