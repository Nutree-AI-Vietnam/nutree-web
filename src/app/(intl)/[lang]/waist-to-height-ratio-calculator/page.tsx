import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WaistToHeightCalculatorPage } from '@/components/tools/WaistToHeightCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  WAIST_TO_HEIGHT_COPY,
  WAIST_TO_HEIGHT_LANGUAGE_ALTERNATES,
  WAIST_TO_HEIGHT_PATH,
} from '@/lib/waist-to-height-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: WAIST_TO_HEIGHT_COPY[lang].metaTitle,
    description: WAIST_TO_HEIGHT_COPY[lang].metaDescription,
    path: WAIST_TO_HEIGHT_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: WAIST_TO_HEIGHT_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlWaistToHeightCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <WaistToHeightCalculatorPage language={lang} />;
}
