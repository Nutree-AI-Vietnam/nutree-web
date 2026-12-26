import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FoodHubPageView } from '@/components/tools/FoodPages';
import { FOOD_LOCALE_COPY, foodHubAlternates, foodHubPath, isFoodLocale } from '@/lib/food-db';
import { createPageMetadata } from '@/lib/seo';

const INTL_FOOD_LOCALES = ['ja', 'ko', 'es'] as const;

const OG_LOCALE_MAP: Record<(typeof INTL_FOOD_LOCALES)[number], string> = {
  ja: 'ja_JP',
  ko: 'ko_KR',
  es: 'es_ES',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_FOOD_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isFoodLocale(lang) || lang === 'vi' || lang === 'en') return {};
  const copy = FOOD_LOCALE_COPY[lang];
  return createPageMetadata({
    title: copy.hubMetaTitle,
    description: copy.hubMetaDescription,
    path: foodHubPath(lang),
    ogLocale: OG_LOCALE_MAP[lang],
    languages: foodHubAlternates(),
  });
}

export default async function IntlFoodHubPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isFoodLocale(lang) || lang === 'vi' || lang === 'en') notFound();
  return <FoodHubPageView locale={lang} />;
}
