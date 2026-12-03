import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MacroCalculatorPage } from '@/components/tools/MacroCalculatorPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { MACRO_COPY, MACRO_LANGUAGE_ALTERNATES, MACRO_PATH } from '@/lib/macro-content';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: MACRO_COPY[lang].metaTitle,
    description: MACRO_COPY[lang].metaDescription,
    path: MACRO_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: MACRO_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlMacroCalculatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <MacroCalculatorPage language={lang} />;
}
