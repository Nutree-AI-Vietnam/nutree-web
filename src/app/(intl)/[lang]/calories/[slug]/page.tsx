import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FoodItemPageView } from '@/components/tools/FoodPages';
import {
  FOOD_LOCALE_COPY,
  foodItemPath,
  getFoodBySlug,
  getFoodsForLocale,
  isFoodLocale,
} from '@/lib/food-db';
import { createPageMetadata } from '@/lib/seo';

const INTL_FOOD_LOCALES = ['ja', 'ko', 'es'] as const;

const OG_LOCALE_MAP: Record<(typeof INTL_FOOD_LOCALES)[number], string> = {
  ja: 'ja_JP',
  ko: 'ko_KR',
  es: 'es_ES',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_FOOD_LOCALES.flatMap((lang) =>
    getFoodsForLocale(lang).map((item) => ({ lang, slug: item.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isFoodLocale(lang) || lang === 'vi' || lang === 'en') return {};
  const item = getFoodBySlug(lang, slug);
  if (!item) return {};
  const copy = FOOD_LOCALE_COPY[lang];
  return createPageMetadata({
    title: copy.itemMetaTitle(item),
    description: copy.itemMetaDescription(item),
    path: foodItemPath(lang, item.slug),
    ogLocale: OG_LOCALE_MAP[lang],
  });
}

export default async function IntlFoodItemPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isFoodLocale(lang) || lang === 'vi' || lang === 'en') notFound();
  const item = getFoodBySlug(lang, slug);
  if (!item) notFound();
  return <FoodItemPageView locale={lang} item={item} />;
}
