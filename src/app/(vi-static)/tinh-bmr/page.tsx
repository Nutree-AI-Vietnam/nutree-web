import { BmrCalculatorPage } from '@/components/tools/BmrCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { BMR_COPY, BMR_LANGUAGE_ALTERNATES, BMR_PATH } from '@/lib/bmr-content';

export const metadata = createPageMetadata({
  title: BMR_COPY.vi.metaTitle,
  description: BMR_COPY.vi.metaDescription,
  path: BMR_PATH.vi,
  languages: BMR_LANGUAGE_ALTERNATES,
});

export default function BmrViPage() {
  return <BmrCalculatorPage language="vi" />;
}
