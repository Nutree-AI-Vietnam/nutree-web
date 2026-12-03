import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BodyFatCalculatorPage } from '@/components/tools/BodyFatCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import {
  BODY_FAT_COPY,
  BODY_FAT_LANGUAGE_ALTERNATES,
  BODY_FAT_PATH,
} from '@/lib/body-fat-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: BODY_FAT_COPY[lang].metaTitle,
    description: BODY_FAT_COPY[lang].metaDescription,
    path: BODY_FAT_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: BODY_FAT_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlBodyFatCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <BodyFatCalculatorPage language={lang} />;
}
