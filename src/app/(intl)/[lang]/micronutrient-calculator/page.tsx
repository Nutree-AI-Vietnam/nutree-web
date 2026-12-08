import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MicronutrientCalculatorPage } from '@/components/tools/MicronutrientCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { MICRONUTRIENT_COPY, MICRONUTRIENT_LANGUAGE_ALTERNATES, MICRONUTRIENT_PATH } from '@/lib/micronutrient-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: MICRONUTRIENT_COPY[lang].metaTitle,
    description: MICRONUTRIENT_COPY[lang].metaDescription,
    path: MICRONUTRIENT_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: MICRONUTRIENT_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlMicronutrientCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <MicronutrientCalculatorPage language={lang} />;
}
