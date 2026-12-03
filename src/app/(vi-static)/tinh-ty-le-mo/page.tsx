import { BodyFatCalculatorPage } from '@/components/tools/BodyFatCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  BODY_FAT_COPY,
  BODY_FAT_LANGUAGE_ALTERNATES,
  BODY_FAT_PATH,
} from '@/lib/body-fat-content';

export const metadata = createPageMetadata({
  title: BODY_FAT_COPY.vi.metaTitle,
  description: BODY_FAT_COPY.vi.metaDescription,
  path: BODY_FAT_PATH.vi,
  languages: BODY_FAT_LANGUAGE_ALTERNATES,
});

export default function BodyFatViPage() {
  return <BodyFatCalculatorPage language="vi" />;
}
