import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HeartRateZonesCalculatorPage } from '@/components/tools/HeartRateZonesCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  HEART_RATE_ZONES_COPY,
  HEART_RATE_ZONES_LANGUAGE_ALTERNATES,
  HEART_RATE_ZONES_PATH,
} from '@/lib/heart-rate-zones-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: HEART_RATE_ZONES_COPY[lang].metaTitle,
    description: HEART_RATE_ZONES_COPY[lang].metaDescription,
    path: HEART_RATE_ZONES_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: HEART_RATE_ZONES_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlHeartRateZonesCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <HeartRateZonesCalculatorPage language={lang} />;
}
