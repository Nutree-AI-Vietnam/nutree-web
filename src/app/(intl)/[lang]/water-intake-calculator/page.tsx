import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WaterIntakeCalculatorPage } from '@/components/tools/WaterIntakeCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  WATER_INTAKE_COPY,
  WATER_INTAKE_LANGUAGE_ALTERNATES,
  WATER_INTAKE_PATH,
} from '@/lib/water-intake-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: WATER_INTAKE_COPY[lang].metaTitle,
    description: WATER_INTAKE_COPY[lang].metaDescription,
    path: WATER_INTAKE_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: WATER_INTAKE_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlWaterIntakeCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <WaterIntakeCalculatorPage language={lang} />;
}
