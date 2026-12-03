import { MacroCalculatorPage } from '@/components/tools/MacroCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { MACRO_COPY, MACRO_LANGUAGE_ALTERNATES, MACRO_PATH } from '@/lib/macro-content';

export const metadata = createPageMetadata({
  title: MACRO_COPY.vi.metaTitle,
  description: MACRO_COPY.vi.metaDescription,
  path: MACRO_PATH.vi,
  languages: MACRO_LANGUAGE_ALTERNATES,
});

export default function MacroViPage() {
  return <MacroCalculatorPage language="vi" />;
}
