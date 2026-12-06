'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useBodyFields } from '@/components/tools/use-body-fields';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { CLASSIC_FORMULAS, calculateIdealWeight, type Sex } from '@/lib/ideal-weight';
import { IDEAL_WEIGHT_COPY } from '@/lib/ideal-weight-content';
import { TDEE_COPY } from '@/lib/tdee-content';
import { KG_PER_POUND } from '@/lib/units';

/**
 * The healthy weight range calculator. It starts from an example so the page shows a worked
 * result before any input and recalculates as the visitor types. Nothing is sent anywhere: the
 * arithmetic is in `lib/ideal-weight.ts` (which reuses `lib/bmi.ts`) and runs in the browser.
 * Labels shared with the TDEE calculator (units, sex, height) come from its copy.
 */
export function IdealWeightCalculator({ language }: { language: HomeLanguage }) {
  const copy = IDEAL_WEIGHT_COPY[language];
  const shared = TDEE_COPY[language].form;
  const tenth = useMemo(
    () => new Intl.NumberFormat(numberLocale(language), { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [language]
  );
  const whole = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 0 }), [language]);
  const ids = { height: useId() };

  const fields = useBodyFields({ height: { value: '170', kind: 'length' } });
  const { imperial } = fields;
  const [sex, setSex] = useState<Sex>('female');

  const result = calculateIdealWeight({ sex, heightCm: fields.metric.height });
  const unit = imperial ? 'lb' : 'kg';
  const weightText = (kg: number) => (imperial ? whole.format(kg / KG_PER_POUND) : tenth.format(kg));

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

          <div>
            <label htmlFor={ids.height} className={labelClass}>
              {shared.height} ({imperial ? 'in' : 'cm'})
            </label>
            <input
              id={ids.height}
              type="number"
              inputMode="decimal"
              value={fields.values.height}
              onChange={(event) => fields.set('height', event.target.value)}
              className={fieldClass}
            />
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
            <p className="mt-6 text-sm text-white/85">{copy.result.rangeTitle}</p>
            <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-energy-lime">
              {copy.result.rangeValue(weightText(result.rangeLowKg), weightText(result.rangeHighKg), unit)}
            </p>
            <p className="mt-3 text-sm text-white/90">{copy.result.rangeNote}</p>

            {copy.result.asian && (
              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="text-sm text-white/85">{copy.result.asian.title}</p>
                <p className="mt-1 text-xl font-semibold">{copy.result.asian.value(weightText(result.asianPointKg), unit)}</p>
                <p className="mt-2 text-sm text-white/90">{copy.result.asian.note}</p>
              </div>
            )}

            <div className="mt-6 border-t border-white/15 pt-4">
              <h3 className="text-base font-semibold">{copy.result.classicTitle}</h3>
              <p className="mt-2 text-sm text-white/90">{copy.result.classicNote}</p>
              {result.formulas ? (
                <dl className="mt-4 divide-y divide-white/15 border-y border-white/15">
                  {CLASSIC_FORMULAS.map((formula) => (
                    <div key={formula} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-sm text-white/85">
                        {copy.result.formulas[formula].name} ({copy.result.formulas[formula].year})
                      </dt>
                      <dd className="text-right font-semibold">
                        {copy.result.formulaValue(weightText(result.formulas![formula]), unit)}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-4 text-sm text-white/90">{copy.result.belowFiveFeet}</p>
              )}
            </div>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
