import { CaloriesBurnedCalculatorPage } from '@/components/tools/CaloriesBurnedCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  CALORIES_BURNED_COPY,
  CALORIES_BURNED_LANGUAGE_ALTERNATES,
  CALORIES_BURNED_PATH,
} from '@/lib/calories-burned-content';

export const metadata = createPageMetadata({
  title: CALORIES_BURNED_COPY.en.metaTitle,
  description: CALORIES_BURNED_COPY.en.metaDescription,
  path: CALORIES_BURNED_PATH.en,
  ogLocale: 'en_US',
  languages: CALORIES_BURNED_LANGUAGE_ALTERNATES,
});

export default function EnglishCaloriesBurnedCalculatorPage() {
  return <CaloriesBurnedCalculatorPage language="en" />;
}
