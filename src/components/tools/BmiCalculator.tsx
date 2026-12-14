'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useMeasurements } from '@/components/tools/use-measurements';
import { calculateBmi } from '@/lib/bmi';
import { BMI_ASIAN_POINTS_DEFAULT, BMI_COPY } from '@/lib/bmi-content';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY } from '@/lib/tdee-content';
import { KG_PER_POUND } from '@/lib/units';

/**
 * The BMI calculator. It starts from an example so the page shows a worked result before any
 * input and recalculates as the visitor types. Nothing is sent anywhere: the arithmetic is in
 * `lib/bmi.ts` and runs in the browser. Labels shared with the TDEE calculator (units, age,
 * height, weight) come from its copy.
 */
export function BmiCalculator({ language }: { language: HomeLanguage }) {
  const copy = BMI_COPY[language];
  const shared = TDEE_COPY[language].form;
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(numberLocale(language), { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [language]
  );
  const wholeFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 0 }), [language]);
  const ids = { age: useId(), height: useId(), weight: useId(), asian: useId() };

  const measurements = useMeasurements({ heightCm: '165', weightKg: '60' });
  const { imperial } = measurements;
  const [age, setAge] = useState('30');
  const [showAsian, setShowAsian] = useState(BMI_ASIAN_POINTS_DEFAULT.has(language));

  const result = calculateBmi({
    age: Number(age),
    heightCm: measurements.heightCm,
    weightKg: measurements.weightKg,
  });

  const weightText = (kg: number) =>
    imperial ? `${wholeFormat.format(kg / KG_PER_POUND)}` : numberFormat.format(kg);
  const national = result && copy.national;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="order-2 rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8 lg:order-1"
        toolname="nutree_bmi_calculator"
        tooldescription="Calculate adult Body Mass Index (BMI) with WHO global categories, WHO Asian action points, Japan JASSO, China WS/T 428-2013, and healthy weight range."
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

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor={ids.age} className={labelClass}>
                {shared.age}
              </label>
              <input
                id={ids.age}
                name="age"
                type="number"
                inputMode="numeric"
                min={18}
                max={100}
                toolparamdescription="Adult age in years (18 to 100)."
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
                name="height"
                type="number"
                inputMode="decimal"
                toolparamdescription="Height in centimetres (metric) or inches (imperial)."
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
                name="weight"
                type="number"
                inputMode="decimal"
                toolparamdescription="Body weight in kilograms (metric) or pounds (imperial)."
                value={measurements.weight}
                onChange={(event) => measurements.setWeight(event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor={ids.asian} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm font-semibold text-foreground">
              <input
                id={ids.asian}
                name="showAsianActionPoints"
                type="checkbox"
                toolparamdescription="Include WHO public-health action points for Asian populations (23.0, 27.5, 32.5, 37.5 kg/m2)."
                checked={showAsian}
                onChange={(event) => setShowAsian(event.target.checked)}
                aria-describedby={`${ids.asian}-hint`}
                className="mt-0.5 h-5 w-5 flex-none accent-primary-forest"
              />
              <span>{copy.form.asian}</span>
            </label>
            <p id={`${ids.asian}-hint`} className="mt-1 pl-8 text-sm text-muted">
              {copy.form.asianHint}
            </p>
          </div>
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
              {numberFormat.format(result.bmi)}
            </p>
            <h2 className="mt-2 font-display text-lg font-bold">{copy.result.title}</h2>
            <p className="mt-1 text-sm text-white/85">{copy.result.bmi}</p>

            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.category}</dt>
                <dd className="text-right font-semibold">{copy.categories[result.who]}</dd>
              </div>
              {national && copy.national?.japan && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-white/85">{copy.national.label}</dt>
                  <dd className="text-right font-semibold">{copy.national.japan[result.japan]}</dd>
                </div>
              )}
              {national && copy.national?.china && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-white/85">{copy.national.label}</dt>
                  <dd className="text-right font-semibold">{copy.national.china[result.china]}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.healthy}</dt>
                <dd className="text-right font-semibold">
                  {copy.result.healthyValue(weightText(result.healthyLowKg), weightText(result.healthyHighKg), imperial ? 'lb' : 'kg')}
                </dd>
              </div>
            </dl>
            {showAsian && (
              <p className="mt-4 text-sm text-white/85">
                {result.asianPoint === null
                  ? copy.result.asianBelow
                  : copy.result.asianReached(numberFormat.format(result.asianPoint))}
              </p>
            )}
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
