import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaloriesBurnedCalculatorPage } from '@/components/tools/CaloriesBurnedCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  CALORIES_BURNED_COPY,
  CALORIES_BURNED_LANGUAGE_ALTERNATES,
  CALORIES_BURNED_PATH,
} from '@/lib/calories-burned-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: CALORIES_BURNED_COPY[lang].metaTitle,
    description: CALORIES_BURNED_COPY[lang].metaDescription,
    path: CALORIES_BURNED_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: CALORIES_BURNED_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlCaloriesBurnedCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <CaloriesBurnedCalculatorPage language={lang} />;
}
