import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EmbedAnalytics } from '@/components/tools/EmbedAnalytics';
import { EmbedCalculator } from '@/components/tools/EmbedCalculator';
import {
  embedCanonicalUrl,
  embedToolLabel,
  EMBED_TOOLS,
  isEmbedTool,
  parseEmbedLang,
  type EmbedTool,
} from '@/lib/embed-snippet';
import { htmlLang } from '@/lib/intl-languages';

type EmbedPageProps = {
  params: Promise<{ tool: string }>;
  searchParams: Promise<{ lang?: string; ref?: string }>;
};

export function generateStaticParams() {
  return EMBED_TOOLS.map((tool) => ({ tool }));
}

export async function generateMetadata({ params, searchParams }: EmbedPageProps): Promise<Metadata> {
  const { tool: toolParam } = await params;
  if (!isEmbedTool(toolParam)) return { robots: { index: false, follow: false } };

  const tool = toolParam as EmbedTool;
  const { lang: langParam } = await searchParams;
  const language = parseEmbedLang(langParam);
  const title = embedToolLabel(tool, language);

  return {
    title,
    alternates: { canonical: embedCanonicalUrl(tool, language) },
    // The widget is a thin copy of the calculator. noindex keeps it out of search; follow
    // leaves any on-page links crawlable. X-Robots-Tag: noindex is also set in frame-headers.js.
    // This route is not listed in sitemap.ts.
    robots: { index: false, follow: true },
  };
}

export default async function EmbedToolPage({ params, searchParams }: EmbedPageProps) {
  const { tool: toolParam } = await params;
  if (!isEmbedTool(toolParam)) notFound();

  const tool = toolParam as EmbedTool;
  const { lang: langParam, ref } = await searchParams;
  const language = parseEmbedLang(langParam);
  const track = ref === 'embed';

  return (
    <div lang={htmlLang(language)} className="px-3 py-3 sm:px-4 sm:py-4">
      <EmbedAnalytics tool={tool} language={language} track={track} />
      <EmbedCalculator tool={tool} language={language} />
    </div>
  );
}
