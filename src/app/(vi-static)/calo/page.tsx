import { FoodHubPageView } from '@/components/tools/FoodPages';
import { FOOD_LOCALE_COPY, foodHubAlternates, foodHubPath } from '@/lib/food-db';
import { createPageMetadata } from '@/lib/seo';

const copy = FOOD_LOCALE_COPY.vi;

export const metadata = createPageMetadata({
  title: copy.hubMetaTitle,
  description: copy.hubMetaDescription,
  path: foodHubPath('vi'),
  ogLocale: 'vi_VN',
  languages: foodHubAlternates(),
});

export default function ViFoodHubPage() {
  return <FoodHubPageView locale="vi" />;
}
