import { DROPOUT_BY_MONTH, WEEK_ILLUSTRATION, type WhyCopy } from '@/lib/why-content';

/** Tallest value the dropout chart leaves room for, in percent. */
const DROPOUT_SCALE = 40;

/** Real data: share of participants who had stopped logging, by month (Harvey et al. 2019). */
export function DropoutChart({ copy }: { copy: WhyCopy['dropout'] }) {
  return (
    <figure className="rounded-3xl border border-border bg-white p-6 shadow-sm md:p-8">
      <figcaption className="text-base font-semibold leading-snug text-foreground">{copy.title}</figcaption>
      <div role="img" aria-label={copy.alt} className="mt-6">
        <div aria-hidden="true" className="flex h-48 items-end gap-3 border-b border-border md:h-56 md:gap-4">
          {DROPOUT_BY_MONTH.map(({ month, percent }, index) => (
            <div key={month} className="flex h-full flex-1 flex-col items-center justify-end">
              <span className="mb-1.5 font-display text-lg font-bold tabular-nums text-primary-forest md:text-xl">
                {percent}%
              </span>
              <div
                className="why-grow w-full rounded-t-lg bg-primary-forest"
                style={{ height: `${(percent / DROPOUT_SCALE) * 100}%`, animationDelay: `${index * 90}ms` }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-2 flex gap-3 md:gap-4">
          {DROPOUT_BY_MONTH.map(({ month }) => (
            <span key={month} className="flex-1 text-center text-xs text-muted md:text-sm">
              {copy.month.replace('{n}', String(month))}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        {copy.caption}{' '}
        <a href="#why-sources" className="font-medium text-primary-forest underline underline-offset-2">
          [1]
        </a>
      </p>
    </figure>
  );
}

/** Concept sketch: attention running down over a day. Carries no data. */
export function AttentionCurve({ copy }: { copy: WhyCopy['problem'] }) {
  return (
    <figure className="rounded-3xl border border-border bg-white p-6 shadow-sm md:p-8">
      <figcaption className="text-base font-semibold text-foreground">{copy.chartTitle}</figcaption>
      <div className="relative mt-4">
        <svg viewBox="0 0 400 170" className="block h-auto w-full" aria-hidden="true">
          <defs>
            <linearGradient id="why-attention" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#29B6A1" stopOpacity="0.32" />
              <stop offset="1" stopColor="#29B6A1" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d="M8 22 C 110 30, 150 70, 205 92 S 330 138, 392 146 L 392 162 L 8 162 Z" fill="url(#why-attention)" />
          <path
            d="M8 22 C 110 30, 150 70, 205 92 S 330 138, 392 146"
            fill="none"
            stroke="#1A4739"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line x1="8" y1="162" x2="392" y2="162" stroke="#D4E5DE" strokeWidth="2" />
          <circle cx="8" cy="22" r="6" fill="#1A4739" />
          <circle cx="205" cy="92" r="6" fill="#1A4739" />
          <circle cx="392" cy="146" r="7" fill="#FB923C" stroke="#fff" strokeWidth="2" />
        </svg>
        <p className="absolute right-0 top-[38%] max-w-[55%] rounded-2xl rounded-br-sm bg-primary-forest px-3.5 py-2 text-sm font-medium leading-snug text-white shadow-md">
          {copy.chartQuestion}
        </p>
      </div>
      <div className="mt-2 flex justify-between text-sm text-muted">
        {copy.chartTimes.map((time) => (
          <span key={time}>{time}</span>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">{copy.chartNote}</p>
    </figure>
  );
}

function LegendItem({ className, label }: { className: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true" className={`inline-block h-3 w-3 rounded-sm ${className}`} />
      {label}
    </span>
  );
}

/** Concept sketch of the weekly budget: one heavy day, lighter targets after it. Carries no data. */
export function WeekBudgetChart({ copy }: { copy: WhyCopy['weekly'] }) {
  const { plan, actual, overshootDay } = WEEK_ILLUSTRATION;
  const barColor = (index: number) => {
    if (index < overshootDay) return 'bg-primary-forest/25';
    return index === overshootDay ? 'bg-energy-orange' : 'bg-primary-teal';
  };
  return (
    <figure className="rounded-3xl border border-border bg-white p-6 shadow-sm md:p-8">
      <div role="img" aria-label={copy.alt}>
        <div aria-hidden="true" className="relative flex h-52 items-end gap-2.5 border-b border-border md:gap-3">
          <div
            className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-primary-forest/50"
            style={{ bottom: `${plan}%` }}
          />
          {actual.map((height, index) => (
            <div key={copy.days[index]} className={`flex-1 rounded-t-lg ${barColor(index)}`} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div aria-hidden="true" className="mt-2 flex gap-2.5 md:gap-3">
          {copy.days.map((day) => (
            <span key={day} className="flex-1 text-center text-xs text-muted md:text-sm">
              {day}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-5 space-y-3 text-sm text-muted">
        <span className="flex flex-wrap gap-x-5 gap-y-2 text-foreground">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block w-5 border-t-2 border-dashed border-primary-forest/60" />
            {copy.legendPlan}
          </span>
          <LegendItem className="bg-energy-orange" label={copy.legendOver} />
          <LegendItem className="bg-primary-teal" label={copy.legendAdjusted} />
        </span>
        <span className="block leading-relaxed">{copy.note}</span>
      </figcaption>
    </figure>
  );
}
