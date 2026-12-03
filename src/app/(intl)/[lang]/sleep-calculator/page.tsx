import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SleepCalculatorPage } from '@/components/tools/SleepCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { createPageMetadata } from '@/lib/seo';
import { SLEEP_COPY, SLEEP_LANGUAGE_ALTERNATES, SLEEP_PATH } from '@/lib/sleep-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: SLEEP_COPY[lang].metaTitle,
    description: SLEEP_COPY[lang].metaDescription,
    path: SLEEP_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: SLEEP_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlSleepCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <SleepCalculatorPage language={lang} />;
}
