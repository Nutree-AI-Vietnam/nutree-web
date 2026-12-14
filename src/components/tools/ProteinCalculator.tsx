'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useMeasurements } from '@/components/tools/use-measurements';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { calculateProtein, type ProteinProfile } from '@/lib/protein';
import { PROTEIN_COPY } from '@/lib/protein-content';
import { TDEE_COPY } from '@/lib/tdee-content';

const PROFILES: ProteinProfile[] = ['general', 'older', 'active'];

/**
 * The protein calculator. It starts from an example and recalculates as the visitor types.
 * Nothing is sent anywhere: the arithmetic is in `lib/protein.ts` and runs in the browser.
 * Labels shared with the TDEE calculator (units, weight) come from its copy.
 */
export function ProteinCalculator({ language }: { language: HomeLanguage }) {
  const copy = PROTEIN_COPY[language];
  const shared = TDEE_COPY[language].form;
  const numberFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 2 }), [language]);
  const ids = { weight: useId(), profile: useId() };

  const measurements = useMeasurements({ heightCm: '165', weightKg: '70' });
  const { imperial } = measurements;
  const [profile, setProfile] = useState<ProteinProfile>('active');

  const result = calculateProtein({ weightKg: measurements.weightKg, profile });
  const text = (value: number) => numberFormat.format(value);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="order-2 rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8 lg:order-1"
        toolname="nutree_protein_calculator"
        tooldescription="Calculate adult daily protein target in grams using FAO/WHO/UNU, PROT-AGE (65+), and ISSN references."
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

          <div>
            <label htmlFor={ids.profile} className={labelClass}>
              {copy.form.profile}
            </label>
            <select
              id={ids.profile}
              name="profile"
              toolparamdescription="Reference group: general adults, adults over 65 (older), or people who train (active)."
              value={profile}
              onChange={(event) => setProfile(event.target.value as ProteinProfile)}
              className={fieldClass}
            >
              {PROFILES.map((item) => (
                <option key={item} value={item}>
                  {copy.form.profiles[item].label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-sm text-muted">{copy.form.profiles[profile].hint}</p>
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
            <p className="font-display text-4xl font-extrabold tracking-tight text-energy-lime sm:text-5xl">
              {copy.result.grams(text(result.gramsLow), text(result.gramsHigh))}
            </p>
            <h2 className="mt-2 font-display text-lg font-bold">{copy.result.title}</h2>
            <p className="mt-1 text-sm text-white/85">{copy.result.perDay}</p>

            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.perKg}</dt>
                <dd className="text-right font-semibold">
                  {copy.result.perKgValue(text(result.perKgLow), text(result.perKgHigh))}
                </dd>
              </div>
              {result.perMeal !== null && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-white/85">{copy.result.perMeal}</dt>
                  <dd className="text-right font-semibold">{copy.result.perMealValue(text(result.perMeal))}</dd>
                </div>
              )}
            </dl>
            <p className="mt-4 text-sm text-white/85">{copy.result.note}</p>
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
