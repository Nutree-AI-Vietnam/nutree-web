'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import {
  AGE_GROUPS,
  calculateSleepTimes,
  DEFAULT_LATENCY_MINUTES,
  formatClock,
  isAgeGroup,
  MAX_LATENCY_MINUTES,
  type AgeGroup,
  type SleepMode,
} from '@/lib/sleep';
import { SLEEP_COPY } from '@/lib/sleep-content';

/**
 * The sleep calculator. It starts from an example (an adult waking at 07:00) so the page shows a
 * worked result before any input and recalculates as the visitor types. Nothing is sent anywhere:
 * the arithmetic is in `lib/sleep.ts` and runs in the browser. Times follow the language's clock
 * (12-hour for English, 24-hour for the others); the time field itself is the browser's own control.
 */
export function SleepCalculator({ language }: { language: HomeLanguage }) {
  const copy = SLEEP_COPY[language];
  const numberFormat = useMemo(() => new Intl.NumberFormat(numberLocale(language)), [language]);
  const ids = { ageGroup: useId(), clock: useId(), latency: useId() };

  const [ageGroup, setAgeGroup] = useState<AgeGroup>('adult');
  const [mode, setMode] = useState<SleepMode>('wake');
  const [wakeClock, setWakeClock] = useState('07:00');
  const [bedClock, setBedClock] = useState('23:00');
  const [latency, setLatency] = useState(String(DEFAULT_LATENCY_MINUTES));

  const clock = mode === 'wake' ? wakeClock : bedClock;
  const latencyText = latency.trim();
  const result = calculateSleepTimes({
    ageGroup,
    mode,
    clock,
    latencyMinutes: latencyText === '' ? Number.NaN : Number(latencyText),
  });

  const time = (value: number) => formatClock(value, copy.result.hour12);
  const n = (value: number) => numberFormat.format(value);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <div>
            <label htmlFor={ids.ageGroup} className={labelClass}>
              {copy.form.ageGroup}
            </label>
            <select
              id={ids.ageGroup}
              value={ageGroup}
              onChange={(event) => {
                if (isAgeGroup(event.target.value)) setAgeGroup(event.target.value);
              }}
              className={fieldClass}
            >
              {AGE_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {copy.form.ageGroups[group].label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-sm text-muted">{copy.form.ageGroups[ageGroup].hint}</p>
          </div>

          <Segmented
            legend={copy.form.modeLegend}
            value={mode}
            options={[
              { value: 'wake', label: copy.form.modeWake },
              { value: 'bed', label: copy.form.modeBed },
            ]}
            onChange={setMode}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={ids.clock} className={labelClass}>
                {mode === 'wake' ? copy.form.wakeTime : copy.form.bedTime}
              </label>
              <input
                id={ids.clock}
                type="time"
                value={clock}
                onChange={(event) => (mode === 'wake' ? setWakeClock(event.target.value) : setBedClock(event.target.value))}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={ids.latency} className={labelClass}>
                {copy.form.latency}
              </label>
              <input
                id={ids.latency}
                type="number"
                inputMode="numeric"
                min={0}
                max={MAX_LATENCY_MINUTES}
                value={latency}
                onChange={(event) => setLatency(event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>
          <p className="-mt-3 text-sm text-muted">{copy.form.latencyHint}</p>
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
            <p className="mt-4 text-sm text-white/90">{copy.result.recommended[ageGroup]}</p>
            <h3 className="mt-6 text-sm font-semibold text-white">
              {mode === 'wake' ? copy.result.bedtimes : copy.result.wakeTimes}
            </h3>
            <ul className="mt-2 divide-y divide-white/15 border-y border-white/15">
              {result.durations.map((option) => (
                <li key={option.hours} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-sm text-white/85">{copy.result.duration(n(option.hours))}</span>
                  <span className="font-display text-2xl font-extrabold tracking-tight text-energy-lime">
                    {time(option.time)}
                  </span>
                </li>
              ))}
            </ul>

            {result.cycles.length > 0 && (
              <>
                <h3 className="mt-6 text-sm font-semibold text-white">{copy.result.cyclesTitle}</h3>
                <ul className="mt-2 divide-y divide-white/15 border-y border-white/15">
                  {result.cycles.map((option) => (
                    <li key={option.cycles} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="text-sm text-white/85">
                        {copy.result.cycle(
                          n(option.cycles),
                          String(Math.floor(option.sleepMinutes / 60)),
                          String(option.sleepMinutes % 60),
                        )}
                      </span>
                      <span className="font-display text-xl font-bold text-white">{time(option.time)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-white/85">{copy.result.cyclesNote}</p>
              </>
            )}

            <p className="mt-6 text-sm text-white/85">{copy.result.evidenceNote}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
