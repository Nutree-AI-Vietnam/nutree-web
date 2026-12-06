'use client';

import { useMemo, useState } from 'react';
import { Segmented } from '@/components/tools/fields';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import {
  calculateWater,
  GLASS_ML,
  WATER_GROUPS,
  WATER_REFERENCES,
  type WaterGroup,
  type WaterReference,
} from '@/lib/water-intake';
import { WATER_INTAKE_COPY } from '@/lib/water-intake-content';

/**
 * The water intake page. It shows two published reference values side by side for the group the
 * visitor picks; there is no body-weight or exercise rule. Nothing is sent anywhere: the values
 * are in `lib/water-intake.ts`.
 */
export function WaterIntakeCalculator({ language }: { language: HomeLanguage }) {
  const copy = WATER_INTAKE_COPY[language];
  const litreFormat = useMemo(
    () => new Intl.NumberFormat(numberLocale(language), { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [language],
  );
  const wholeFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);

  const [group, setGroup] = useState<WaterGroup>('woman');
  const [reference, setReference] = useState<WaterReference>('both');

  const result = calculateWater(group);
  const litres = (value: number) => copy.result.litres(litreFormat.format(value));
  const showEfsa = reference !== 'nam';
  const showNam = reference !== 'efsa';

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <Segmented
            legend={copy.form.group}
            value={group}
            options={WATER_GROUPS.map((value) => ({ value, label: copy.form.groups[value] }))}
            onChange={setGroup}
          />
          <p className="-mt-3 text-sm text-muted">{copy.form.adultsOnly}</p>

          <Segmented
            legend={copy.form.reference}
            value={reference}
            options={WATER_REFERENCES.map((value) => ({ value, label: copy.form.references[value] }))}
            onChange={setReference}
          />
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:top-28"
      >
        <h2 className="font-display text-xl font-bold">{copy.result.title}</h2>

        {result && (
          <>
            {showEfsa && (
              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="text-sm font-semibold text-white">{copy.result.efsaTitle}</p>
                <p className="mt-1 text-sm text-white/85">{copy.result.total}</p>
                <p className="font-display text-4xl font-extrabold tracking-tight text-energy-lime">{litres(result.efsa.totalL)}</p>
                <p className="mt-2 text-sm text-white/85">{copy.result.efsaNote}</p>
                <p className="mt-2 text-sm text-white/85">{copy.result.efsaNoSplit}</p>
              </div>
            )}

            {showNam && (
              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="text-sm font-semibold text-white">{copy.result.namTitle}</p>
                {result.nam ? (
                  <>
                    <p className="mt-1 text-sm text-white/85">{copy.result.total}</p>
                    <p className="font-display text-4xl font-extrabold tracking-tight text-energy-lime">{litres(result.nam.totalL)}</p>
                    <p className="mt-2 text-sm text-white/85">{copy.result.namNote}</p>
                    <dl className="mt-3 divide-y divide-white/15 border-y border-white/15 text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-2">
                        <dt className="text-white/85">{copy.result.drinksShare(wholeFormat.format(result.nam.drinksShare * 100))}</dt>
                        <dd className="text-right font-semibold">{litres(result.nam.drinksL)}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2">
                        <dt className="text-white/85">{copy.result.drinks}</dt>
                        <dd className="text-right font-semibold">
                          {copy.result.glasses(wholeFormat.format(result.nam.drinksGlasses), wholeFormat.format(GLASS_ML))}
                        </dd>
                      </div>
                    </dl>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-white/85">{copy.result.namNotShown}</p>
                )}
              </div>
            )}

            <p className="mt-6 text-sm text-white/90">{copy.result.heatNote}</p>
          </>
        )}
      </section>
    </div>
  );
}
