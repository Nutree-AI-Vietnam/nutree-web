import { MealPlanPage } from '@/components/tools/MealPlanPage';
import { MEAL_PLAN_COPY } from '@/lib/meal-plan-content';
import { MEAL_PLAN_PATH } from '@/lib/meal-plan';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: MEAL_PLAN_COPY.metaTitle,
  description: MEAL_PLAN_COPY.metaDescription,
  path: MEAL_PLAN_PATH,
});

export default function ThucDonGiamCanPage() {
  return <MealPlanPage />;
}
