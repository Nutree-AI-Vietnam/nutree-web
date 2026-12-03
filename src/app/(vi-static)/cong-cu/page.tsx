import { ToolsIndexPage } from '@/components/tools/ToolsIndexPage';
import { createPageMetadata } from '@/lib/seo';
import { TOOLS_INDEX_COPY, TOOLS_INDEX_LANGUAGE_ALTERNATES, TOOLS_INDEX_PATH } from '@/lib/tools-index-content';

export const metadata = createPageMetadata({
  title: TOOLS_INDEX_COPY.vi.metaTitle,
  description: TOOLS_INDEX_COPY.vi.metaDescription,
  path: TOOLS_INDEX_PATH.vi,
  languages: TOOLS_INDEX_LANGUAGE_ALTERNATES,
});

export default function ToolsIndexViPage() {
  return <ToolsIndexPage language="vi" />;
}
