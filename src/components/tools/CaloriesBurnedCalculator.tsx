'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useMeasurements } from '@/components/tools/use-measurements';
import { ACTIVITIES, calculateCaloriesBurned, isActivity, type ActivityId } from '@/lib/calories-burned';
import { CALORIES_BURNED_COPY } from '@/lib/calories-burned-content';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY } from '@/lib/tdee-content';

/**
 * The calories burned calculator. It starts from an example so the page shows a worked result before
 * any input and recalculates as the visitor types. Nothing is sent anywhere: the arithmetic is in
 * `lib/calories-burned.ts` and runs in the browser. Labels shared with the TDEE calculator (units and
 * weight) come from its copy, and the weight field and the metric/imperial switch are the same hook
 * the other calculators use (its height field is not shown here).
 */
export function CaloriesBurnedCalculator({ language }: { language: HomeLanguage }) {
  const copy = CALORIES_BURNED_COPY[language];
  const shared = TDEE_COPY[language].form;
  const numberFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);
  const metFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language), { minimumFractionDigits: 1, maximumFractionDigits: 1 }), [language]);
  const ids = { activity: useId(), weight: useId(), minutes: useId() };

  const measurements = useMeasurements({ heightCm: '165', weightKg: '70' });
  const { imperial } = measurements;
  const [activity, setActivity] = useState<ActivityId>('walking-brisk');
  const [minutes, setMinutes] = useState('30');

  const result = calculateCaloriesBurned({ weightKg: measurements.weightKg, activity, minutes: Number(minutes) });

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

          <div className="grid grid-cols-2 gap-3">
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
            <div>
              <label htmlFor={ids.minutes} className={labelClass}>
                {copy.form.minutes}
              </label>
              <input
                id={ids.minutes}
                type="number"
                inputMode="numeric"
                min={1}
                max={600}
                value={minutes}
                onChange={(event) => setMinutes(event.target.value)}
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
              value={activity}
              onChange={(event) => {
                if (isActivity(event.target.value)) setActivity(event.target.value);
              }}
              className={fieldClass}
            >
              {ACTIVITIES.map((item) => (
                <option key={item.id} value={item.id}>
                  {copy.activities[item.id]}
                </option>
              ))}
            </select>
          </div>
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
            <p className="mt-6 text-sm text-white/85">{copy.result.session}</p>
            <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-energy-lime">
              {numberFormat.format(result.session)}
              <span className="ml-2 text-base font-semibold text-white/85">{copy.result.kcal}</span>
            </p>
            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.perHour}</dt>
                <dd className="text-right font-semibold">
                  {numberFormat.format(result.perHour)}{' '}
                  <span className="text-sm font-normal text-white/85">{copy.result.kcal}</span>
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-white/90">{copy.result.metLine(metFormat.format(result.met), result.code)}</p>
            <p className="mt-4 text-sm text-white/90">{copy.result.restNote}</p>
            <p className="mt-3 text-sm text-white/85">{copy.result.averageNote}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
