import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CalorieDeficitCalculatorPage } from '@/components/tools/CalorieDeficitCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  CALORIE_DEFICIT_COPY,
  CALORIE_DEFICIT_LANGUAGE_ALTERNATES,
  CALORIE_DEFICIT_PATH,
} from '@/lib/calorie-deficit-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: CALORIE_DEFICIT_COPY[lang].metaTitle,
    description: CALORIE_DEFICIT_COPY[lang].metaDescription,
    path: CALORIE_DEFICIT_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: CALORIE_DEFICIT_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlCalorieDeficitCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <CalorieDeficitCalculatorPage language={lang} />;
}
