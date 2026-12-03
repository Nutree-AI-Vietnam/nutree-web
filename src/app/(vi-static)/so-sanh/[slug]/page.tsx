import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComparePage } from '@/components/compare/ComparePage';
import { compareMetadata } from '@/lib/compare/metadata';
import { compareParams, competitorForSlug } from '@/lib/compare/registry';

// Only the pages in the registry exist. Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return compareParams(['vi']).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const id = competitorForSlug(slug, 'vi');
  return id ? compareMetadata(id, 'vi') : {};
}

export default async function CompareViPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const id = competitorForSlug(slug, 'vi');
  if (!id) notFound();
  return <ComparePage id={id} language="vi" />;
}
