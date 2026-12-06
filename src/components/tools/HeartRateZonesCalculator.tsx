'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass } from '@/components/tools/fields';
import { calculateHeartRateZones, type IntensityRanges } from '@/lib/heart-rate-zones';
import { HEART_RATE_ZONES_COPY } from '@/lib/heart-rate-zones-content';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';

/**
 * The heart rate zone calculator. It starts from an example so the page shows a worked result before
 * any input and recalculates as the visitor types. Nothing is sent anywhere: the arithmetic is in
 * `lib/heart-rate-zones.ts` and runs in the browser.
 */
export function HeartRateZonesCalculator({ language }: { language: HomeLanguage }) {
  const copy = HEART_RATE_ZONES_COPY[language];
  const numberFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);
  const ids = { age: useId(), resting: useId(), restingHint: useId() };

  const [age, setAge] = useState('35');
  const [resting, setResting] = useState('');

  const restingText = resting.trim();
  const result = calculateHeartRateZones({ age: Number(age), resting: restingText === '' ? undefined : Number(restingText) });
  const n = (value: number) => numberFormat.format(value);

  const rangeTable = (title: string, ranges: { byAge: IntensityRanges; tanaka: IntensityRanges }) => (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-white/15 text-left text-white/85">
              <th scope="col" className="py-2 pr-3 font-normal">
                <span className="sr-only">{copy.result.rangesTitle}</span>
              </th>
              <th scope="col" className="px-2 py-2 text-right font-normal">
                {copy.result.byAge}
              </th>
              <th scope="col" className="py-2 pl-2 text-right font-normal">
                {copy.result.tanaka}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/15">
            {(['moderate', 'vigorous'] as const).map((level) => (
              <tr key={level}>
                <th scope="row" className="py-3 pr-3 text-left font-normal text-white/85">
                  {copy.result[level]}
                </th>
                {([ranges.byAge, ranges.tanaka] as const).map((set, index) => (
                  <td key={index} className="px-2 py-3 text-right font-semibold first:pl-0 last:pr-0">
                    {n(set[level].low)}–{n(set[level].high)}{' '}
                    <span className="text-xs font-normal text-white/85">{copy.result.bpm}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <div>
            <label htmlFor={ids.age} className={labelClass}>
              {copy.form.age}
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
            <label htmlFor={ids.resting} className={labelClass}>
              {copy.form.resting}
            </label>
            <input
              id={ids.resting}
              type="number"
              inputMode="numeric"
              min={30}
              max={120}
              value={resting}
              onChange={(event) => setResting(event.target.value)}
              aria-describedby={ids.restingHint}
              className={fieldClass}
            />
            <p id={ids.restingHint} className="mt-1.5 text-sm text-muted">
              {copy.form.restingHint}
            </p>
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
            <h3 className="mt-6 text-sm font-semibold text-white">{copy.result.maxTitle}</h3>
            <dl className="mt-2 divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.byAge}</dt>
                <dd className="font-display text-3xl font-extrabold tracking-tight text-energy-lime">
                  {n(result.maxByAge)}
                  <span className="ml-2 text-sm font-semibold text-white/85">{copy.result.bpm}</span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-white/85">{copy.result.tanaka}</dt>
                <dd className="font-display text-3xl font-extrabold tracking-tight text-energy-lime">
                  {n(result.maxTanaka)}
                  <span className="ml-2 text-sm font-semibold text-white/85">{copy.result.bpm}</span>
                </dd>
              </div>
            </dl>

            {rangeTable(copy.result.rangesTitle, result.ofMax)}

            {result.reserve ? (
              rangeTable(copy.result.reserveTitle, result.reserve)
            ) : (
              <p className="mt-6 text-sm text-white/90">
                {result.restingRejected ? copy.form.restingRejected : copy.result.reserveHint}
              </p>
            )}

            <p className="mt-6 text-sm text-white/85">{copy.result.spread}</p>
            <p className="mt-3 text-sm text-white/90">{copy.result.medication}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
