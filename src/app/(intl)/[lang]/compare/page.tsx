import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CompareIndexPage } from '@/components/compare/CompareIndexPage';
import { compareIndexMetadata } from '@/lib/compare/metadata';
import { compareIndexAvailable } from '@/lib/compare/registry';
import { isIntlLanguage } from '@/lib/intl-languages';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isIntlLanguage(lang) || !compareIndexAvailable(lang)) return {};
  return compareIndexMetadata(lang);
}

export default async function IntlCompareIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  // A language with no comparison yet has no index.
  if (!isIntlLanguage(lang) || !compareIndexAvailable(lang)) notFound();
  return <CompareIndexPage language={lang} />;
}
