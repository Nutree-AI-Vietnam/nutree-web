import { CalorieDeficitCalculatorPage } from '@/components/tools/CalorieDeficitCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  CALORIE_DEFICIT_COPY,
  CALORIE_DEFICIT_LANGUAGE_ALTERNATES,
  CALORIE_DEFICIT_PATH,
} from '@/lib/calorie-deficit-content';

export const metadata = createPageMetadata({
  title: CALORIE_DEFICIT_COPY.en.metaTitle,
  description: CALORIE_DEFICIT_COPY.en.metaDescription,
  path: CALORIE_DEFICIT_PATH.en,
  ogLocale: 'en_US',
  languages: CALORIE_DEFICIT_LANGUAGE_ALTERNATES,
});

export default function EnglishCalorieDeficitCalculatorPage() {
  return <CalorieDeficitCalculatorPage language="en" />;
}
