import { CalorieDeficitCalculatorPage } from '@/components/tools/CalorieDeficitCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  CALORIE_DEFICIT_COPY,
  CALORIE_DEFICIT_LANGUAGE_ALTERNATES,
  CALORIE_DEFICIT_PATH,
} from '@/lib/calorie-deficit-content';

export const metadata = createPageMetadata({
  title: CALORIE_DEFICIT_COPY.vi.metaTitle,
  description: CALORIE_DEFICIT_COPY.vi.metaDescription,
  path: CALORIE_DEFICIT_PATH.vi,
  languages: CALORIE_DEFICIT_LANGUAGE_ALTERNATES,
});

export default function CalorieDeficitViPage() {
  return <CalorieDeficitCalculatorPage language="vi" />;
}
