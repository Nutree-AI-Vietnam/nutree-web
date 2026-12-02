import { TdeeCalculatorPage } from '@/components/tools/TdeeCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { TDEE_COPY, TDEE_LANGUAGE_ALTERNATES, TDEE_PATH } from '@/lib/tdee-content';

export const metadata = createPageMetadata({
  title: TDEE_COPY.en.metaTitle,
  description: TDEE_COPY.en.metaDescription,
  path: TDEE_PATH.en,
  ogLocale: 'en_US',
  languages: TDEE_LANGUAGE_ALTERNATES,
});

export default function EnglishTdeeCalculatorPage() {
  return <TdeeCalculatorPage language="en" />;
}
