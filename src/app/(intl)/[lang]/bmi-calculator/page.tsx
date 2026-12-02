import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BmiCalculatorPage } from '@/components/tools/BmiCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { BMI_COPY, BMI_LANGUAGE_ALTERNATES, BMI_PATH } from '@/lib/bmi-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: BMI_COPY[lang].metaTitle,
    description: BMI_COPY[lang].metaDescription,
    path: BMI_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: BMI_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlBmiCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <BmiCalculatorPage language={lang} />;
}
