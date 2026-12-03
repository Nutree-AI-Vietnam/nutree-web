import { BmrCalculatorPage } from '@/components/tools/BmrCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { BMR_COPY, BMR_LANGUAGE_ALTERNATES, BMR_PATH } from '@/lib/bmr-content';

export const metadata = createPageMetadata({
  title: BMR_COPY.en.metaTitle,
  description: BMR_COPY.en.metaDescription,
  path: BMR_PATH.en,
  ogLocale: 'en_US',
  languages: BMR_LANGUAGE_ALTERNATES,
});

export default function EnglishBmrCalculatorPage() {
  return <BmrCalculatorPage language="en" />;
}
