import { MicronutrientCalculatorPage } from '@/components/tools/MicronutrientCalculatorPage';
import { MICRONUTRIENT_COPY, MICRONUTRIENT_LANGUAGE_ALTERNATES, MICRONUTRIENT_PATH } from '@/lib/micronutrient-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: MICRONUTRIENT_COPY.en.metaTitle,
  description: MICRONUTRIENT_COPY.en.metaDescription,
  path: MICRONUTRIENT_PATH.en,
  ogLocale: 'en_US',
  languages: MICRONUTRIENT_LANGUAGE_ALTERNATES,
});

export default function EnglishMicronutrientCalculatorPage() {
  return <MicronutrientCalculatorPage language="en" />;
}
