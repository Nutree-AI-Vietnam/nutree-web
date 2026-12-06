import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComparePage } from '@/components/compare/ComparePage';
import { compareMetadata } from '@/lib/compare/metadata';
import { compareParams, competitorForSlug, isCompareLanguage } from '@/lib/compare/registry';
import { INTL_LANGUAGES, isIntlLanguage } from '@/lib/intl-languages';

// Only the (language, slug) pairs in the registry exist. Any other pair is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return compareParams(INTL_LANGUAGES);
}

type Params = Promise<{ lang: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isIntlLanguage(lang) || !isCompareLanguage(lang)) return {};
  const id = competitorForSlug(slug, lang);
  return id ? compareMetadata(id, lang) : {};
}

export default async function IntlComparePage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (!isIntlLanguage(lang) || !isCompareLanguage(lang)) notFound();
  const id = competitorForSlug(slug, lang);
  if (!id) notFound();
  return <ComparePage id={id} language={lang} />;
}
