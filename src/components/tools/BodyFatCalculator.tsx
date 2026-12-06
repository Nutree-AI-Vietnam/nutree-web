'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useBodyFields } from '@/components/tools/use-body-fields';
import { calculateBodyFat, type Sex } from '@/lib/body-fat';
import { BODY_FAT_COPY } from '@/lib/body-fat-content';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY } from '@/lib/tdee-content';
import { KG_PER_POUND } from '@/lib/units';

/**
 * The body fat calculator (US Navy circumference method). It starts from an example so the page
 * shows a worked result before any input and recalculates as the visitor types. Nothing is sent
 * anywhere: the arithmetic is in `lib/body-fat.ts` and runs in the browser. Labels shared with the
 * TDEE calculator (units, sex, height, weight) come from its copy.
 */
export function BodyFatCalculator({ language }: { language: HomeLanguage }) {
  const copy = BODY_FAT_COPY[language];
  const shared = TDEE_COPY[language].form;
  const tenth = useMemo(
    () => new Intl.NumberFormat(numberLocale(language), { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [language]
  );
  const whole = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 0 }), [language]);
  const ids = { height: useId(), neck: useId(), waist: useId(), hip: useId(), weight: useId() };

  const fields = useBodyFields({
    height: { value: '165', kind: 'length' },
    neck: { value: '32', kind: 'length' },
    waist: { value: '75', kind: 'length' },
    hip: { value: '98', kind: 'length' },
    weight: { value: '62', kind: 'mass' },
  });
  const { imperial, values, metric } = fields;
  const [sex, setSex] = useState<Sex>('female');

  const result = calculateBodyFat({
    sex,
    heightCm: metric.height,
    neckCm: metric.neck,
    waistCm: metric.waist,
    hipCm: metric.hip,
    weightKg: Number.isFinite(metric.weight) ? metric.weight : undefined,
  });

  const lengthUnit = imperial ? 'in' : 'cm';
  const massUnit = imperial ? 'lb' : 'kg';
  const massText = (kg: number) => (imperial ? whole.format(kg / KG_PER_POUND) : tenth.format(kg));

  const lengthField = (key: 'height' | 'neck' | 'waist' | 'hip', label: string) => (
    <div>
      <label htmlFor={ids[key]} className={labelClass}>
        {label} ({lengthUnit})
      </label>
      <input
        id={ids[key]}
        type="number"
        inputMode="decimal"
        value={values[key]}
        onChange={(event) => fields.set(key, event.target.value)}
        className={fieldClass}
      />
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
            onChange={(value) => fields.switchUnits(value === 'imperial')}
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

          <div className="grid grid-cols-2 gap-3">
            {lengthField('height', shared.height)}
            {lengthField('neck', copy.form.neck)}
            {lengthField('waist', copy.form.waist)}
            {sex === 'female' && lengthField('hip', copy.form.hip)}
            <div>
              <label htmlFor={ids.weight} className={labelClass}>
                {shared.weight} ({massUnit}), {copy.form.optional}
              </label>
              <input
                id={ids.weight}
                type="number"
                inputMode="decimal"
                value={values.weight}
                onChange={(event) => fields.set('weight', event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <h3 className={labelClass}>{copy.form.measureTitle}</h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted">
              <li>{copy.form.measure.height}</li>
              <li>{copy.form.measure.neck}</li>
              <li>{sex === 'male' ? copy.form.measure.waistMale : copy.form.measure.waist}</li>
              {sex === 'female' && <li>{copy.form.measure.hip}</li>}
            </ul>
          </div>
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:top-28"
      >
        <h2 className="font-display text-xl font-bold">{copy.result.title}</h2>

        {result.ok ? (
          <>
            <p className="mt-6 text-sm text-white/85">{copy.result.bodyFat}</p>
            <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-energy-lime">
              {tenth.format(result.bodyFatPercent)}
              <span className="ml-2 text-base font-semibold text-white/85">{copy.result.percent}</span>
            </p>
            {result.fatMassKg !== undefined && result.leanMassKg !== undefined && (
              <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-white/85">{copy.result.fatMass}</dt>
                  <dd className="text-right font-semibold">
                    {massText(result.fatMassKg)} <span className="text-sm font-normal text-white/85">{massUnit}</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-white/85">{copy.result.leanMass}</dt>
                  <dd className="text-right font-semibold">
                    {massText(result.leanMassKg)} <span className="text-sm font-normal text-white/85">{massUnit}</span>
                  </dd>
                </div>
              </dl>
            )}
            <p className="mt-4 text-sm text-white/90">{copy.result.estimateNote}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">
            {result.reason === 'invalid' ? copy.form.outOfRange : copy.form.failures[result.reason]}
          </p>
        )}
      </section>
    </div>
  );
}
