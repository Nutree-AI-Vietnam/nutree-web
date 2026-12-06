'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useMeasurements } from '@/components/tools/use-measurements';
import { calculateBmr } from '@/lib/bmr';
import { BMR_COPY } from '@/lib/bmr-content';
import { calculatorName } from '@/lib/calculator-content';
import { calculatorPath } from '@/lib/calculator-tools';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import type { Sex } from '@/lib/tdee';
import { TDEE_COPY } from '@/lib/tdee-content';

/**
 * The BMR calculator. It starts from an example so the page shows a worked result before any
 * input and recalculates as the visitor types. Nothing is sent anywhere: the arithmetic is in
 * `lib/bmr.ts` (which reuses the Mifflin–St Jeor function in `lib/tdee.ts`) and runs in the
 * browser. Labels shared with the TDEE calculator (units, sex, age, height, weight) come from its
 * copy.
 */
export function BmrCalculator({ language }: { language: HomeLanguage }) {
  const copy = BMR_COPY[language];
  const shared = TDEE_COPY[language].form;
  const kcalFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);
  const ids = { age: useId(), height: useId(), weight: useId(), bodyFat: useId() };

  const measurements = useMeasurements({ heightCm: '165', weightKg: '60' });
  const { imperial } = measurements;
  const [sex, setSex] = useState<Sex>('female');
  const [age, setAge] = useState('30');
  const [bodyFat, setBodyFat] = useState('');

  const result = calculateBmr({
    sex,
    age: Number(age),
    heightCm: measurements.heightCm,
    weightKg: measurements.weightKg,
    bodyFatPercent: bodyFat.trim() === '' ? null : Number(bodyFat),
  });

  const kcal = (value: number) => kcalFormat.format(value);

  const row = (label: string, note: string, value: string, highlight = false) => (
    <div className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-sm font-semibold text-white">{label}</dt>
        <dd className={highlight ? 'text-right font-display text-2xl font-extrabold text-energy-lime' : 'text-right font-semibold'}>
          {value}
        </dd>
      </div>
      <p className="mt-1 text-sm text-white/85">{note}</p>
    </div>
  );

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
            <label htmlFor={ids.bodyFat} className={labelClass}>
              {copy.form.bodyFat} (%)
            </label>
            <input
              id={ids.bodyFat}
              type="number"
              inputMode="decimal"
              value={bodyFat}
              onChange={(event) => setBodyFat(event.target.value)}
              className={fieldClass}
            />
            <p className="mt-1.5 text-sm text-muted">{copy.form.bodyFatHint}</p>
            {result?.bodyFatInvalid && <p className="mt-1.5 text-sm font-semibold text-foreground">{copy.form.bodyFatInvalid}</p>}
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
            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {row(copy.result.mifflin, copy.result.mifflinNote, `${kcal(result.mifflin)} ${copy.result.perDay}`, true)}
              {row(copy.result.harris, copy.result.harrisNote, `${kcal(result.harrisBenedict)} ${copy.result.perDay}`)}
              {row(
                copy.result.katch,
                result.katchMcArdle === null ? copy.result.katchMissing : copy.result.katchNote,
                result.katchMcArdle === null ? '–' : `${kcal(result.katchMcArdle)} ${copy.result.perDay}`,
              )}
            </dl>
            <p className="mt-4 text-sm text-white/90">{copy.result.why}</p>
            <p className="mt-3 text-sm text-white/90">
              {copy.result.next.before}
              <Link
                href={calculatorPath('tdee', language)}
                className="font-semibold underline decoration-white/60 underline-offset-2 hover:text-energy-lime"
              >
                {calculatorName('tdee', language)}
              </Link>
              {copy.result.next.after}
            </p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
