import Link from 'next/link';
import { EMAIL_DAY_MENU_COPY, EMAIL_DAY_MENU_DISHES } from '@/lib/email-day-menu';
import { numberLocale } from '@/lib/intl-languages';
import { mealPlanHref, type MealPlan } from '@/lib/meal-plan';

/** One day of dishes and one button into the app, for people who come from an email. */
export function EmailDayMenu({ plan }: { plan: MealPlan }) {
  const copy = EMAIL_DAY_MENU_COPY;
  const numberFormat = new Intl.NumberFormat(numberLocale('vi'));

  return (
    <div className="bg-[#EEF4F0] pb-12 pt-20 md:pb-20 md:pt-28">
      <div className="mx-auto max-w-lg px-4">
        <h1 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-primary-forest">
          {copy.title(numberFormat.format(plan.total))}
        </h1>
        <p className="mt-1 text-base text-muted">{copy.intro}</p>

        <ol className="mt-4 divide-y divide-primary-forest/10 rounded-3xl bg-white px-4 ring-1 ring-primary-forest/10">
          {plan.meals.map((meal) => {
            const dish = EMAIL_DAY_MENU_DISHES[meal.id];
            return (
              <li key={meal.id} className="flex items-center gap-3 py-3">
                {dish.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/thuc-don/${dish.image}.webp`}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 flex-none rounded-2xl object-cover"
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-muted">{copy.slots[meal.slot]}</p>
                  <p className="font-semibold leading-snug text-foreground">{meal.name}</p>
                  <p className="text-sm leading-snug text-muted">{dish.serving}</p>
                </div>
                <p className="flex-none font-semibold tabular-nums text-primary-forest">
                  {numberFormat.format(meal.kcal)} <span className="text-sm font-normal text-muted">kcal</span>
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 rounded-3xl bg-primary-forest p-5 text-white">
          <h2 className="font-display text-xl font-bold leading-snug">{copy.next.title}</h2>
          <p className="mt-2 text-base leading-relaxed text-white/90">{copy.next.text}</p>
          <a
            href={copy.next.href}
            data-cta-placement="email_day_menu"
            className="mt-4 flex min-h-[3.25rem] items-center justify-center rounded-full bg-white px-6 text-base font-semibold text-primary-forest transition hover:bg-energy-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-forest"
          >
            {copy.next.button}
          </a>
          <p className="mt-3 text-center text-sm text-white/80">{copy.next.note}</p>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted">{copy.limits}</p>
        <p className="mt-3 text-sm">
          <Link
            href={mealPlanHref(plan.target)}
            className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2"
          >
            {copy.fullPage}
          </Link>
        </p>
      </div>
    </div>
  );
}
