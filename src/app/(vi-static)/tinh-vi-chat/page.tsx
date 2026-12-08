import { MicronutrientCalculatorPage } from '@/components/tools/MicronutrientCalculatorPage';
import { MICRONUTRIENT_COPY, MICRONUTRIENT_LANGUAGE_ALTERNATES, MICRONUTRIENT_PATH } from '@/lib/micronutrient-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: MICRONUTRIENT_COPY.vi.metaTitle,
  description: MICRONUTRIENT_COPY.vi.metaDescription,
  path: MICRONUTRIENT_PATH.vi,
  languages: MICRONUTRIENT_LANGUAGE_ALTERNATES,
});

export default function MicronutrientViPage() {
  return <MicronutrientCalculatorPage language="vi" />;
}
