import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProteinCalculatorPage } from '@/components/tools/ProteinCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { PROTEIN_COPY, PROTEIN_LANGUAGE_ALTERNATES, PROTEIN_PATH } from '@/lib/protein-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: PROTEIN_COPY[lang].metaTitle,
    description: PROTEIN_COPY[lang].metaDescription,
    path: PROTEIN_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: PROTEIN_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlProteinCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <ProteinCalculatorPage language={lang} />;
}
