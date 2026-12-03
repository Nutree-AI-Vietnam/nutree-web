import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IdealWeightCalculatorPage } from '@/components/tools/IdealWeightCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  IDEAL_WEIGHT_COPY,
  IDEAL_WEIGHT_LANGUAGE_ALTERNATES,
  IDEAL_WEIGHT_PATH,
} from '@/lib/ideal-weight-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: IDEAL_WEIGHT_COPY[lang].metaTitle,
    description: IDEAL_WEIGHT_COPY[lang].metaDescription,
    path: IDEAL_WEIGHT_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: IDEAL_WEIGHT_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlIdealWeightCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <IdealWeightCalculatorPage language={lang} />;
}
