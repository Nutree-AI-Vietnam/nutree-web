import { TdeeCalculatorPage } from '@/components/tools/TdeeCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { TDEE_COPY, TDEE_LANGUAGE_ALTERNATES, TDEE_PATH } from '@/lib/tdee-content';

export const metadata = createPageMetadata({
  title: TDEE_COPY.vi.metaTitle,
  description: TDEE_COPY.vi.metaDescription,
  path: TDEE_PATH.vi,
  languages: TDEE_LANGUAGE_ALTERNATES,
});

export default function TinhTdeePage() {
  return <TdeeCalculatorPage language="vi" />;
}
