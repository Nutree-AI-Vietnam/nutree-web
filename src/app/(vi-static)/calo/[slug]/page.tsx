import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FoodItemPageView } from '@/components/tools/FoodPages';
import { FOOD_LOCALE_COPY, foodItemPath, getFoodBySlug, getFoodsForLocale } from '@/lib/food-db';
import { createPageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getFoodsForLocale('vi').map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getFoodBySlug('vi', slug);
  if (!item) return {};
  const copy = FOOD_LOCALE_COPY.vi;
  return createPageMetadata({
    title: copy.itemMetaTitle(item),
    description: copy.itemMetaDescription(item),
    path: foodItemPath('vi', item.slug),
    ogLocale: 'vi_VN',
  });
}

export default async function ViFoodItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getFoodBySlug('vi', slug);
  if (!item) notFound();
  return <FoodItemPageView locale="vi" item={item} />;
}
