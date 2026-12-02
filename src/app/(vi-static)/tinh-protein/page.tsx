import { ProteinCalculatorPage } from '@/components/tools/ProteinCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { PROTEIN_COPY, PROTEIN_LANGUAGE_ALTERNATES, PROTEIN_PATH } from '@/lib/protein-content';

export const metadata = createPageMetadata({
  title: PROTEIN_COPY.vi.metaTitle,
  description: PROTEIN_COPY.vi.metaDescription,
  path: PROTEIN_PATH.vi,
  languages: PROTEIN_LANGUAGE_ALTERNATES,
});

export default function ProteinViPage() {
  return <ProteinCalculatorPage language="vi" />;
}
