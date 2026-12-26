import { FoodHubPageView } from '@/components/tools/FoodPages';
import { FOOD_LOCALE_COPY, foodHubAlternates, foodHubPath } from '@/lib/food-db';
import { createPageMetadata } from '@/lib/seo';

const copy = FOOD_LOCALE_COPY.en;

export const metadata = createPageMetadata({
  title: copy.hubMetaTitle,
  description: copy.hubMetaDescription,
  path: foodHubPath('en'),
  ogLocale: 'en_US',
  languages: foodHubAlternates(),
});

export default function EnFoodHubPage() {
  return <FoodHubPageView locale="en" />;
}
