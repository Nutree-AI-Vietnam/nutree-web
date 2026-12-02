import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomePage } from '@/components/home/HomePage';
import { HOME_LANGUAGE_ALTERNATES } from '@/lib/home-language';
import { INTL_HOME_METADATA, INTL_HOME_PATH, INTL_OG_LOCALE, isIntlLanguage } from '@/lib/intl-languages';
import { DEFAULT_OG_IMAGE, createPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) return {};
  const copy = INTL_HOME_METADATA[lang];
  return createPageMetadata({
    title: copy.title,
    description: copy.description,
    path: INTL_HOME_PATH[lang],
    ogLocale: INTL_OG_LOCALE[lang],
    languages: HOME_LANGUAGE_ALTERNATES,
    image: { ...DEFAULT_OG_IMAGE, alt: copy.imageAlt },
  });
}

export default async function IntlHome({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  return <HomePage language={lang} />;
}
