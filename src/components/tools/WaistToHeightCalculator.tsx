'use client';

import { useId, useMemo } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useBodyFields } from '@/components/tools/use-body-fields';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY } from '@/lib/tdee-content';
import { CM_PER_INCH } from '@/lib/units';
import { calculateWaistToHeight } from '@/lib/waist-to-height';
import { WAIST_TO_HEIGHT_COPY } from '@/lib/waist-to-height-content';

/**
 * The waist-to-height ratio calculator. It starts from an example so the page shows a worked
 * result before any input and recalculates as the visitor types. Nothing is sent anywhere: the
 * arithmetic is in `lib/waist-to-height.ts` and runs in the browser.
 */
export function WaistToHeightCalculator({ language }: { language: HomeLanguage }) {
  const copy = WAIST_TO_HEIGHT_COPY[language];
  const ratioFormat = useMemo(
    () => new Intl.NumberFormat(numberLocale(language), { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    [language]
  );
  const tenth = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 1 }), [language]);
  const ids = { waist: useId(), height: useId() };

  const fields = useBodyFields({
    waist: { value: '80', kind: 'length' },
    height: { value: '170', kind: 'length' },
  });
  const { imperial } = fields;

  const result = calculateWaistToHeight({ waistCm: fields.metric.waist, heightCm: fields.metric.height });
  const unit = imperial ? 'in' : 'cm';
  const band = result ? copy.result.bands[result.band] : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <Segmented
            legend={TDEE_COPY[language].form.units}
            value={imperial ? 'imperial' : 'metric'}
            options={[
              { value: 'metric', label: copy.form.unitMetric },
              { value: 'imperial', label: copy.form.unitImperial },
            ]}
            onChange={(value) => fields.switchUnits(value === 'imperial')}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={ids.waist} className={labelClass}>
                {copy.form.waist} ({unit})
              </label>
              <input
                id={ids.waist}
                type="number"
                inputMode="decimal"
                value={fields.values.waist}
                onChange={(event) => fields.set('waist', event.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={ids.height} className={labelClass}>
                {copy.form.height} ({unit})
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

          <div>
            <h3 className={labelClass}>{copy.form.measureTitle}</h3>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted">
              {copy.form.measureSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:top-28"
      >
        <h2 className="font-display text-xl font-bold">{copy.result.title}</h2>

        {result && band ? (
          <>
            <p className="mt-6 text-sm text-white/85">{copy.result.ratio}</p>
            <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-energy-lime">
              {ratioFormat.format(result.ratio)}
            </p>
            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              <div className="py-3">
                <dt className="text-sm text-white/85">{copy.result.band}</dt>
                <dd className="mt-1 font-semibold">{band.label}</dd>
                <dd className="mt-1 text-sm text-white/90">{band.text}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-white/90">{copy.result.message}</p>
            <p className="mt-2 text-sm text-white/90">
              {copy.result.halfHeight(tenth.format(imperial ? result.halfHeightCm / CM_PER_INCH : result.halfHeightCm), unit)}
            </p>
            <p className="mt-4 text-sm text-white/85">{copy.result.appliesTo}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
