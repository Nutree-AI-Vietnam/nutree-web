'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useMeasurements } from '@/components/tools/use-measurements';
import { calculateCalorieDeficit, PACES, type PaceKgPerWeek } from '@/lib/calorie-deficit';
import { CALORIE_DEFICIT_COPY } from '@/lib/calorie-deficit-content';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import type { ActivityLevel, Sex } from '@/lib/tdee';
import { TDEE_COPY } from '@/lib/tdee-content';
import { KG_PER_POUND } from '@/lib/units';

const ACTIVITY_LEVELS: ActivityLevel[] = ['light', 'moderate', 'vigorous'];

/**
 * The calorie deficit calculator. It starts from an example so the page shows a worked result
 * before any input and recalculates as the visitor types. Nothing is sent anywhere: the
 * arithmetic is in `lib/calorie-deficit.ts` (which reuses `lib/tdee.ts`) and runs in the browser.
 * Labels shared with the TDEE calculator (units, sex, age, height, weight, activity) come from
 * its copy.
 */
export function CalorieDeficitCalculator({ language }: { language: HomeLanguage }) {
  const copy = CALORIE_DEFICIT_COPY[language];
  const shared = TDEE_COPY[language].form;
  const kcalFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);
  const paceFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 2 }), [language]);
  const ids = { age: useId(), height: useId(), weight: useId(), activity: useId() };

  const measurements = useMeasurements({ heightCm: '160', weightKg: '58' });
  const { imperial } = measurements;
  const [sex, setSex] = useState<Sex>('female');
  const [age, setAge] = useState('30');
  const [activity, setActivity] = useState<ActivityLevel>('light');
  const [pace, setPace] = useState<PaceKgPerWeek>(0.5);

  const result = calculateCalorieDeficit({
    sex,
    age: Number(age),
    heightCm: measurements.heightCm,
    weightKg: measurements.weightKg,
    activity,
    pace,
  });

  const unit = imperial ? 'lb' : 'kg';
  const paceText = (kg: number) => copy.form.paceOption(paceFormat.format(imperial ? kg / KG_PER_POUND : kg), unit);
  const kcal = (value: number) => kcalFormat.format(value);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <Segmented
            legend={shared.units}
            value={imperial ? 'imperial' : 'metric'}
            options={[
              { value: 'metric', label: shared.metric },
              { value: 'imperial', label: shared.imperial },
            ]}
            onChange={(value) => measurements.switchUnits(value === 'imperial')}
          />

          <Segmented
            legend={shared.sex}
            value={sex}
            options={[
              { value: 'female', label: shared.female },
              { value: 'male', label: shared.male },
            ]}
            onChange={setSex}
          />

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor={ids.age} className={labelClass}>
                {shared.age}
              </label>
              <input
                id={ids.age}
                type="number"
                inputMode="numeric"
                min={18}
                max={80}
                value={age}
                onChange={(event) => setAge(event.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={ids.height} className={labelClass}>
                {shared.height} ({imperial ? 'in' : 'cm'})
              </label>
              <input
                id={ids.height}
                type="number"
                inputMode="decimal"
                value={measurements.height}
                onChange={(event) => measurements.setHeight(event.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={ids.weight} className={labelClass}>
                {shared.weight} ({imperial ? 'lb' : 'kg'})
              </label>
              <input
                id={ids.weight}
                type="number"
                inputMode="decimal"
                value={measurements.weight}
                onChange={(event) => measurements.setWeight(event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor={ids.activity} className={labelClass}>
              {shared.activity}
            </label>
            <select
              id={ids.activity}
              value={activity}
              onChange={(event) => setActivity(event.target.value as ActivityLevel)}
              className={fieldClass}
            >
              {ACTIVITY_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {shared.activityOptions[level].label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-sm text-muted">{shared.activityOptions[activity].hint}</p>
          </div>

          <Segmented
            legend={copy.form.pace}
            value={String(pace)}
            options={PACES.map((value) => ({ value: String(value), label: paceText(value) }))}
            onChange={(value) => setPace(Number(value) as PaceKgPerWeek)}
          />
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:top-28"
      >
        <h2 className="font-display text-xl font-bold">{copy.result.title}</h2>

        {result ? (
          <>
            {result.belowFloor ? (
              <>
                <p className="mt-6 text-sm text-white/85">{copy.result.floorTitle}</p>
                <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-energy-lime">
                  {kcal(result.floor)}
                  <span className="ml-2 text-base font-semibold text-white/85">{copy.result.perDay}</span>
                </p>
                <p className="mt-3 text-sm text-white/90">{copy.result.floorText(kcal(result.floor), sex)}</p>
                <p className="mt-3 text-sm text-white/90">
                  {result.slowerPace === null ? copy.result.noPaceFits : copy.result.slowerPace(paceText(result.slowerPace))}
                </p>
                <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-white/85">{copy.result.maintenance}</dt>
                    <dd className="text-right font-semibold">
                      {kcal(result.maintenance)}{' '}
                      <span className="text-sm font-normal text-white/85">{copy.result.perDay}</span>
                    </dd>
                  </div>
                </dl>
              </>
            ) : (
              <>
                <p className="mt-6 text-sm text-white/85">{copy.result.target}</p>
                <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-energy-lime">
                  {kcal(result.target)}
                  <span className="ml-2 text-base font-semibold text-white/85">{copy.result.perDay}</span>
                </p>
                <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-white/85">{copy.result.maintenance}</dt>
                    <dd className="text-right font-semibold">
                      {kcal(result.maintenance)}{' '}
                      <span className="text-sm font-normal text-white/85">{copy.result.perDay}</span>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-white/85">{copy.result.deficit}</dt>
                    <dd className="text-right font-semibold">
                      {kcal(result.dailyDeficit)}{' '}
                      <span className="text-sm font-normal text-white/85">{copy.result.perDay}</span>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-white/85">{copy.result.below}</dt>
                    <dd className="text-right font-semibold">{copy.result.belowValue(kcalFormat.format(result.percentBelow))}</dd>
                  </div>
                </dl>
              </>
            )}
            {result.fasterThanGradual && <p className="mt-4 text-sm text-white/90">{copy.result.fastNote}</p>}
            <p className="mt-4 text-sm text-white/85">{copy.result.adaptNote}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
