import { createFeedResponse } from '@/lib/blog-feed';
import { INTL_BLOG_LANGUAGES, isIntlBlogLanguage } from '@/lib/intl-languages';

// Built once per deploy, like the pages it lists.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_BLOG_LANGUAGES.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isIntlBlogLanguage(lang)) return new Response('Not found', { status: 404 });
  return createFeedResponse(lang);
}
