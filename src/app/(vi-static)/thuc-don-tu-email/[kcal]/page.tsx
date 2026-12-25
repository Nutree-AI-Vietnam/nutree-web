import { EmailDayMenu } from '@/components/tools/EmailDayMenu';
import { EMAIL_DAY_MENU_KCALS, emailDayMenu } from '@/lib/email-day-menu';
import { MEAL_PLAN_PATH } from '@/lib/meal-plan';
import { MEAL_PLAN_COPY } from '@/lib/meal-plan-content';
import { createPageMetadata } from '@/lib/seo';

/** A version of the menu page, so its canonical address is the menu page. */
export const metadata = {
  ...createPageMetadata({
    title: MEAL_PLAN_COPY.metaTitle,
    description: MEAL_PLAN_COPY.metaDescription,
    path: MEAL_PLAN_PATH,
  }),
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return EMAIL_DAY_MENU_KCALS.map((kcal) => ({ kcal: String(kcal) }));
}

export default async function EmailDayMenuPage({ params }: { params: Promise<{ kcal: string }> }) {
  const { kcal } = await params;
  return <EmailDayMenu plan={emailDayMenu(kcal)} />;
}
