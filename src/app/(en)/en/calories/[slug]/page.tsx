import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FoodItemPageView } from '@/components/tools/FoodPages';
import { FOOD_LOCALE_COPY, foodItemPath, getFoodBySlug, getFoodsForLocale } from '@/lib/food-db';
import { createPageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getFoodsForLocale('en').map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getFoodBySlug('en', slug);
  if (!item) return {};
  const copy = FOOD_LOCALE_COPY.en;
  return createPageMetadata({
    title: copy.itemMetaTitle(item),
    description: copy.itemMetaDescription(item),
    path: foodItemPath('en', item.slug),
    ogLocale: 'en_US',
  });
}

export default async function EnFoodItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getFoodBySlug('en', slug);
  if (!item) notFound();
  return <FoodItemPageView locale="en" item={item} />;
}
