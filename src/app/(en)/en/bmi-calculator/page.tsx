import { BmiCalculatorPage } from '@/components/tools/BmiCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { BMI_COPY, BMI_LANGUAGE_ALTERNATES, BMI_PATH } from '@/lib/bmi-content';

export const metadata = createPageMetadata({
  title: BMI_COPY.en.metaTitle,
  description: BMI_COPY.en.metaDescription,
  path: BMI_PATH.en,
  ogLocale: 'en_US',
  languages: BMI_LANGUAGE_ALTERNATES,
});

export default function EnglishBmiCalculatorPage() {
  return <BmiCalculatorPage language="en" />;
}
