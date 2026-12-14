'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { fieldClass, labelClass } from '@/components/tools/fields';
import { numberLocale } from '@/lib/intl-languages';
import {
  MEAL_PLAN_EXAMPLE_KCAL,
  MEAL_PLAN_KCAL_MAX,
  MEAL_PLAN_KCAL_MIN,
  buildMealPlan,
  parseMealPlanKcal,
  type MealPlan,
} from '@/lib/meal-plan';
import { MEAL_PLAN_COPY } from '@/lib/meal-plan-content';

/**
 * The meal plan. It starts from a worked example so a result is on screen before any input,
 * then reads `?kcal=` after mount. The arithmetic stays in `lib/meal-plan.ts`.
 */
export function MealPlanTool() {
  const copy = MEAL_PLAN_COPY;
  const numberFormat = useMemo(() => new Intl.NumberFormat(numberLocale('vi')), []);
  const inputId = useId();
  const [raw, setRaw] = useState(String(MEAL_PLAN_EXAMPLE_KCAL));

  useEffect(() => {
    const kcal = new URLSearchParams(window.location.search).get('kcal');
    if (kcal && parseMealPlanKcal(kcal) != null) setRaw(kcal.trim());
  }, []);

  const plan: MealPlan | null = buildMealPlan(parseMealPlanKcal(raw) ?? Number.NaN);
  const kcal = (value: number) => numberFormat.format(value);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="order-2 rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8 lg:order-1"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>
        <div className="mt-6">
          <label htmlFor={inputId} className={labelClass}>
            {copy.form.calories} ({copy.form.caloriesUnit})
          </label>
          <input
            id={inputId}
            name="kcal"
            type="number"
            inputMode="numeric"
            min={MEAL_PLAN_KCAL_MIN}
            max={MEAL_PLAN_KCAL_MAX}
            step={1}
            value={raw}
            onChange={(event) => setRaw(event.target.value)}
            className={fieldClass}
          />
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {copy.form.helpBefore}
            <Link href="/tinh-tdee" className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2">
              {copy.form.helpTdee}
            </Link>
            {copy.form.helpBetween}
            <Link
              href="/tinh-tham-hut-calo"
              className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2"
            >
              {copy.form.helpDeficit}
            </Link>
            {copy.form.helpAfter}
          </p>
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="order-1 rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:order-2 lg:top-24"
      >
        {plan ? (
          <>
            <p className="font-display text-5xl font-extrabold tracking-tight text-energy-lime">
              {kcal(plan.total)}
              <span className="ml-2 text-base font-semibold text-white/85">{copy.result.perDay}</span>
            </p>
            <h2 className="mt-2 font-display text-lg font-bold">{copy.result.title}</h2>
            <p className="mt-1 text-sm text-white/85">
              {copy.result.targetLabel} {kcal(plan.target)} {copy.result.perDay}
              {'. '}
              {plan.gap === 0 ? copy.result.gapExact : plan.gap > 0 ? copy.result.gapOver(kcal(plan.gap)) : copy.result.gapUnder(kcal(-plan.gap))}
            </p>
            <ol className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {plan.meals.map((meal) => (
                <li key={meal.id} className="py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/70">{copy.result.slots[meal.slot]}</p>
                  <p className="mt-1 flex items-baseline justify-between gap-4">
                    <Link href={meal.post} className="font-semibold underline decoration-white/40 underline-offset-2">
                      {meal.name}
                    </Link>
                    <span className="shrink-0 font-semibold">
                      {kcal(meal.kcal)} <span className="text-sm font-normal text-white/85">{copy.result.perDay}</span>
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-white/75">{meal.serving}</p>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <h2 className="font-display text-xl font-bold">{copy.result.title}</h2>
            <p className="mt-4 text-base text-white/90">{copy.form.outOfRange}</p>
          </>
        )}
      </section>
    </div>
  );
}
