import { BmiCalculatorPage } from '@/components/tools/BmiCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { BMI_COPY, BMI_LANGUAGE_ALTERNATES, BMI_PATH } from '@/lib/bmi-content';

export const metadata = createPageMetadata({
  title: BMI_COPY.vi.metaTitle,
  description: BMI_COPY.vi.metaDescription,
  path: BMI_PATH.vi,
  languages: BMI_LANGUAGE_ALTERNATES,
});

export default function BmiViPage() {
  return <BmiCalculatorPage language="vi" />;
}
