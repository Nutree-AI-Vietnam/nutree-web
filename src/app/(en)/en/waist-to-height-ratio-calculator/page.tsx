import { WaistToHeightCalculatorPage } from '@/components/tools/WaistToHeightCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  WAIST_TO_HEIGHT_COPY,
  WAIST_TO_HEIGHT_LANGUAGE_ALTERNATES,
  WAIST_TO_HEIGHT_PATH,
} from '@/lib/waist-to-height-content';

export const metadata = createPageMetadata({
  title: WAIST_TO_HEIGHT_COPY.en.metaTitle,
  description: WAIST_TO_HEIGHT_COPY.en.metaDescription,
  path: WAIST_TO_HEIGHT_PATH.en,
  ogLocale: 'en_US',
  languages: WAIST_TO_HEIGHT_LANGUAGE_ALTERNATES,
});

export default function EnglishWaistToHeightCalculatorPage() {
  return <WaistToHeightCalculatorPage language="en" />;
}
