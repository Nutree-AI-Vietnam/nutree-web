import { MacroCalculatorPage } from '@/components/tools/MacroCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { MACRO_COPY, MACRO_LANGUAGE_ALTERNATES, MACRO_PATH } from '@/lib/macro-content';

export const metadata = createPageMetadata({
  title: MACRO_COPY.en.metaTitle,
  description: MACRO_COPY.en.metaDescription,
  path: MACRO_PATH.en,
  ogLocale: 'en_US',
  languages: MACRO_LANGUAGE_ALTERNATES,
});

export default function EnglishMacroCalculatorPage() {
  return <MacroCalculatorPage language="en" />;
}
