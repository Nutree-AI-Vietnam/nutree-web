import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ToolsIndexPage } from '@/components/tools/ToolsIndexPage';
import { INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { createPageMetadata } from '@/lib/seo';
import { TOOLS_INDEX_COPY, TOOLS_INDEX_LANGUAGE_ALTERNATES, TOOLS_INDEX_PATH } from '@/lib/tools-index-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  return createPageMetadata({
    title: TOOLS_INDEX_COPY[lang].metaTitle,
    description: TOOLS_INDEX_COPY[lang].metaDescription,
    path: TOOLS_INDEX_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: TOOLS_INDEX_LANGUAGE_ALTERNATES,
  });
}

export default async function IntlToolsIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <ToolsIndexPage language={lang} />;
}
