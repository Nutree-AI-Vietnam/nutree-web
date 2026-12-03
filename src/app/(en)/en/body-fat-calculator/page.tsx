import { BodyFatCalculatorPage } from '@/components/tools/BodyFatCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  BODY_FAT_COPY,
  BODY_FAT_LANGUAGE_ALTERNATES,
  BODY_FAT_PATH,
} from '@/lib/body-fat-content';

export const metadata = createPageMetadata({
  title: BODY_FAT_COPY.en.metaTitle,
  description: BODY_FAT_COPY.en.metaDescription,
  path: BODY_FAT_PATH.en,
  ogLocale: 'en_US',
  languages: BODY_FAT_LANGUAGE_ALTERNATES,
});

export default function EnglishBodyFatCalculatorPage() {
  return <BodyFatCalculatorPage language="en" />;
}
