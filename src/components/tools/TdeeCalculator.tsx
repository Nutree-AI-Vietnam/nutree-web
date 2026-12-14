'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { mealPlanHref } from '@/lib/meal-plan';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import {
  calculateTdee,
  inchesToCm,
  poundsToKg,
  type ActivityLevel,
  type Goal,
  type Sex,
} from '@/lib/tdee';
import { TDEE_COPY } from '@/lib/tdee-content';

const ACTIVITY_LEVELS: ActivityLevel[] = ['light', 'moderate', 'vigorous'];
const GOALS: Goal[] = ['cut', 'recomp', 'bulk'];

/**
 * The calculator itself. It starts from an example so the page shows a worked result before any
 * input, and recalculates as the visitor types. Nothing is sent anywhere: the arithmetic is in
 * `lib/tdee.ts` and runs in the browser.
 */
export function TdeeCalculator({ language }: { language: HomeLanguage }) {
  const copy = TDEE_COPY[language];
  const numberFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);
  const ids = { age: useId(), height: useId(), weight: useId(), activity: useId() };

  const [imperial, setImperial] = useState(false);
  const [sex, setSex] = useState<Sex>('female');
  const [age, setAge] = useState('30');
  const [height, setHeight] = useState('160');
  const [weight, setWeight] = useState('58');
  const [activity, setActivity] = useState<ActivityLevel>('light');
  const [goal, setGoal] = useState<Goal>('cut');

  const switchUnits = (toImperial: boolean) => {
    if (toImperial === imperial) return;
    const h = Number(height);
    const w = Number(weight);
    if (Number.isFinite(h) && h > 0) setHeight(String(Math.round(toImperial ? h / 2.54 : inchesToCm(h))));
    if (Number.isFinite(w) && w > 0) setWeight(String(Math.round(toImperial ? w / 0.45359237 : poundsToKg(w))));
    setImperial(toImperial);
  };

  const result = calculateTdee({
    sex,
    age: Number(age),
    heightCm: imperial ? inchesToCm(Number(height)) : Number(height),
    weightKg: imperial ? poundsToKg(Number(weight)) : Number(weight),
    activity,
    goal,
  });
  const kcal = (value: number) => numberFormat.format(value);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="order-2 rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8 lg:order-1"
        toolname="nutree_tdee_calculator"
        tooldescription="Calculate adult BMR, TDEE range, daily calorie target, weekly calorie budget, and protein range using Mifflin-St Jeor and FAO/WHO/UNU 2004 activity bands."
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <Segmented
            legend={copy.form.units}
            value={imperial ? 'imperial' : 'metric'}
            options={[
              { value: 'metric', label: copy.form.metric },
              { value: 'imperial', label: copy.form.imperial },
            ]}
            onChange={(value) => switchUnits(value === 'imperial')}
          />

          <Segmented
            legend={copy.form.sex}
            value={sex}
            options={[
              { value: 'female', label: copy.form.female },
              { value: 'male', label: copy.form.male },
            ]}
            onChange={setSex}
          />

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor={ids.age} className={labelClass}>
                {copy.form.age}
              </label>
              <input
                id={ids.age}
                name="age"
                type="number"
                inputMode="numeric"
                min={18}
                max={80}
                toolparamdescription="Adult age in years (18 to 80)."
                value={age}
                onChange={(event) => setAge(event.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={ids.height} className={labelClass}>
                {copy.form.height} ({imperial ? 'in' : 'cm'})
              </label>
              <input
                id={ids.height}
                name="height"
                type="number"
                inputMode="decimal"
                toolparamdescription="Height in centimetres (metric) or inches (imperial)."
                value={height}
                onChange={(event) => setHeight(event.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={ids.weight} className={labelClass}>
                {copy.form.weight} ({imperial ? 'lb' : 'kg'})
              </label>
              <input
                id={ids.weight}
                name="weight"
                type="number"
                inputMode="decimal"
                toolparamdescription="Body weight in kilograms (metric) or pounds (imperial)."
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor={ids.activity} className={labelClass}>
              {copy.form.activity}
            </label>
            <select
              id={ids.activity}
              name="activity"
              toolparamdescription="FAO/WHO/UNU lifestyle activity level: light, moderate, or vigorous."
              value={activity}
              onChange={(event) => setActivity(event.target.value as ActivityLevel)}
              className={fieldClass}
            >
              {ACTIVITY_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {copy.form.activityOptions[level].label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-sm text-muted">{copy.form.activityOptions[activity].hint}</p>
          </div>

          <Segmented
            legend={copy.form.goal}
            value={goal}
            options={GOALS.map((value) => ({ value, label: copy.form.goalOptions[value] }))}
            onChange={setGoal}
          />
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="order-1 rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:order-2 lg:top-24"
      >
        {result ? (
          <>
            <p className="font-display text-5xl font-extrabold tracking-tight text-energy-lime">
              {kcal(result.target)}
              <span className="ml-2 text-base font-semibold text-white/85">{copy.result.perDay}</span>
            </p>
            <h2 className="mt-2 font-display text-lg font-bold">{copy.result.title}</h2>
            <p className="mt-1 text-sm text-white/85">{copy.result.target}</p>
            {result.floorApplied && <p className="mt-2 text-sm text-white/85">{copy.result.floorNote}</p>}

            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.weekly}</dt>
                <dd className="text-right font-semibold">
                  {kcal(result.weeklyBudget)} <span className="text-sm font-normal text-white/85">{copy.result.perWeek}</span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.tdee}</dt>
                <dd className="text-right font-semibold">
                  {kcal(result.tdee)} <span className="text-sm font-normal text-white/85">{copy.result.perDay}</span>
                  <span className="mt-1 block text-xs font-normal text-white/75">
                    {copy.result.tdeeRange(kcal(result.tdeeLow), kcal(result.tdeeHigh))}
                  </span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.bmr}</dt>
                <dd className="text-right font-semibold">
                  {kcal(result.bmr)} <span className="text-sm font-normal text-white/85">{copy.result.perDay}</span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.protein}</dt>
                <dd className="text-right font-semibold">
                  {copy.result.proteinValue(result.proteinLow, result.proteinHigh)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-white/85">{copy.result.estimateNote}</p>
            {language === 'vi' ? (
              <p className="mt-4 text-sm text-white/85">
                <Link href={mealPlanHref(result.target)} className="font-semibold text-energy-lime underline decoration-white/40 underline-offset-2">
                  Thực đơn giảm cân
                </Link>{' '}
                cho khoảng {kcal(result.target)} kcal một ngày.
              </p>
            ) : null}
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
