import { ProteinCalculatorPage } from '@/components/tools/ProteinCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { PROTEIN_COPY, PROTEIN_LANGUAGE_ALTERNATES, PROTEIN_PATH } from '@/lib/protein-content';

export const metadata = createPageMetadata({
  title: PROTEIN_COPY.en.metaTitle,
  description: PROTEIN_COPY.en.metaDescription,
  path: PROTEIN_PATH.en,
  ogLocale: 'en_US',
  languages: PROTEIN_LANGUAGE_ALTERNATES,
});

export default function EnglishProteinCalculatorPage() {
  return <ProteinCalculatorPage language="en" />;
}
