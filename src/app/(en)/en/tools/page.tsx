import { ToolsIndexPage } from '@/components/tools/ToolsIndexPage';
import { createPageMetadata } from '@/lib/seo';
import { TOOLS_INDEX_COPY, TOOLS_INDEX_LANGUAGE_ALTERNATES, TOOLS_INDEX_PATH } from '@/lib/tools-index-content';

export const metadata = createPageMetadata({
  title: TOOLS_INDEX_COPY.en.metaTitle,
  description: TOOLS_INDEX_COPY.en.metaDescription,
  path: TOOLS_INDEX_PATH.en,
  ogLocale: 'en_US',
  languages: TOOLS_INDEX_LANGUAGE_ALTERNATES,
});

export default function EnglishToolsIndexPage() {
  return <ToolsIndexPage language="en" />;
}
