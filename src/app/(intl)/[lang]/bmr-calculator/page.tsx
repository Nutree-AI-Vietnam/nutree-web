import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BmrCalculatorPage } from '@/components/tools/BmrCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { BMR_COPY, BMR_LANGUAGE_ALTERNATES, BMR_PATH } from '@/lib/bmr-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: BMR_COPY[lang].metaTitle,
    description: BMR_COPY[lang].metaDescription,
    path: BMR_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: BMR_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlBmrCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <BmrCalculatorPage language={lang} />;
}
