'use client';

import type { ReactNode } from 'react';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { AttentionCurve, DropoutChart, WeekBudgetChart } from '@/components/why/WhyCharts';
import { cn } from '@/lib/cn';
import { pageFamilyPath } from '@/lib/intl-page-paths';
import { useLocale } from '@/lib/locale-context';
import { WHY_SOURCES, type WhyCopy, type WhySource } from '@/lib/why-content';

/** One line icon per item of solution.features, in order: photo, adapting target, weekly budget, next meal. */
const FEATURE_ICONS: ReactNode[] = [
  <>
    <path d="M6 16a4 4 0 0 1 4-4h5l3-4h12l3 4h5a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V16Z" />
    <circle cx="24" cy="25" r="8" />
  </>,
  <>
    <circle cx="24" cy="24" r="17" />
    <circle cx="24" cy="24" r="9" />
    <path d="M24 24 38 10M38 10h-7M38 10v7" />
  </>,
  <>
    <path d="M6 40h36" />
    <path d="M10 40V24M18 40V24M26 40V12M34 40V28M42 40V28" />
  </>,
  <>
    <circle cx="26" cy="26" r="15" />
    <circle cx="26" cy="26" r="7" />
    <path d="M7 8v10a3 3 0 0 0 3 3v19M4 8v8M10 8v8" />
  </>,
];

const H2 = 'font-display text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl';
const BODY = 'text-lg leading-relaxed text-muted';

function Band({ children, tinted = false }: { children: ReactNode; tinted?: boolean }) {
  return (
    <section className={cn('py-16 md:py-24', tinted && 'bg-primary-forest/[0.04]')}>
      <div className="container mx-auto max-w-6xl px-4">{children}</div>
    </section>
  );
}

function SourceMark({ id }: { id: WhySource['id'] }) {
  const number = WHY_SOURCES.findIndex((source) => source.id === id) + 1;
  return (
    <a href="#why-sources" className="font-medium text-primary-forest underline underline-offset-2">
      [{number}]
    </a>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M6 16a4 4 0 0 1 4-4h5l3-4h12l3 4h5a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V16Z" />
      <circle cx="24" cy="25" r="8" />
    </svg>
  );
}

export function WhyNutreeContent({ copy }: { copy?: WhyCopy }) {
  const { t, language } = useLocale();
  // The five other languages pass their own text; Vietnamese and English read it from the locale.
  const w = copy ?? t.whyNutree;

  return (
    <article className="overflow-hidden">
      {/* Hero: the claim, next to the data behind it */}
      <section className="relative pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="mesh-bg absolute inset-0 opacity-40" />
        <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-primary-forest/20 bg-primary-forest/10 px-4 py-2 text-sm font-medium text-primary-forest">
              {w.badge}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {w.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{w.heroSubtitle}</p>
          </div>
          <DropoutChart copy={w.dropout} />
        </div>
      </section>

      {/* The problem */}
      <Band tinted>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className={H2}>{w.problem.title}</h2>
            <p className={cn(BODY, 'mt-6')}>{w.problem.p1}</p>
            <p className={cn(BODY, 'mt-4')}>{w.problem.p2}</p>
            <blockquote className="mt-5 border-l-4 border-primary-teal pl-5 font-display text-xl font-semibold leading-snug text-foreground">
              {w.problem.quote}
            </blockquote>
            <p className={cn(BODY, 'mt-5')}>{w.problem.p3}</p>
          </div>
          <AttentionCurve copy={w.problem} />
        </div>
      </Band>

      {/* What tracking by hand costs */}
      <Band>
        <div className="max-w-2xl">
          <h2 className={H2}>{w.cost.title}</h2>
          <p className={cn(BODY, 'mt-6')}>{w.cost.intro}</p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {w.cost.stats.map((item) => (
            <li key={item.label} className="rounded-3xl border border-border bg-white p-7 shadow-sm">
              <p className="font-display text-4xl font-extrabold tracking-tight text-primary-forest md:text-5xl">{item.stat}</p>
              <p className="mt-3 leading-relaxed text-muted">
                {item.label} <SourceMark id={item.source} />
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-foreground">
          {w.cost.note} <SourceMark id="harvey" />
        </p>
      </Band>

      {/* Five steps against one */}
      <Band tinted>
        <div className="max-w-2xl">
          <h2 className={H2}>{w.friction.title}</h2>
          <p className={cn(BODY, 'mt-6')}>{w.friction.intro}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-7 shadow-sm">
            <h3 className="font-display text-lg font-bold text-foreground">{w.friction.manualLabel}</h3>
            <ol className="mt-5 space-y-3">
              {w.friction.steps.map((step, index) => (
                <li key={step} className="flex items-center gap-4 text-foreground">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary-forest/10 text-sm font-bold tabular-nums text-primary-forest">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-primary-forest p-7 text-white shadow-sm md:p-10">
            <h3 className="font-display text-lg font-bold text-white/80">{w.friction.nutreeLabel}</h3>
            <p className="mt-6 flex items-center gap-4 font-display text-3xl font-extrabold leading-tight md:text-4xl">
              <CameraIcon />
              {w.friction.nutreeStep}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{w.friction.nutreeDetail}</p>
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-foreground">{w.friction.outro}</p>
      </Band>

      {/* Three things at once */}
      <Band>
        <div className="max-w-2xl">
          <h2 className={H2}>{w.formula.title}</h2>
          <p className={cn(BODY, 'mt-6')}>{w.formula.p1}</p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          {w.formula.parts.flatMap((part, index) => [
            ...(index > 0
              ? [
                  <li key={`plus-${part.name}`} aria-hidden="true" className="flex items-center justify-center font-display text-3xl font-bold text-primary-emerald">
                    +
                  </li>,
                ]
              : []),
            <li key={part.name} className="rounded-3xl border border-border bg-white p-7 shadow-sm">
              <h3 className="font-display text-xl font-bold text-foreground">{part.name}</h3>
              <p className="mt-2 leading-relaxed text-muted">{part.desc}</p>
            </li>,
          ])}
        </ul>
        <p className="mt-4 rounded-3xl bg-gradient-brand px-7 py-5 text-center font-display text-2xl font-extrabold text-white">
          = {w.formula.result}
        </p>
        <p className={cn(BODY, 'mt-8 max-w-2xl')}>{w.formula.p2}</p>
      </Band>

      {/* What Nutree does */}
      <Band tinted>
        <div className="max-w-2xl">
          <h2 className={H2}>{w.solution.title}</h2>
          <p className={cn(BODY, 'mt-6')}>{w.solution.intro}</p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {w.solution.features.map((feature, index) => (
            <li key={feature.title} className="flex gap-5 rounded-3xl border border-border bg-white p-7 shadow-sm">
              <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-primary-forest text-white">
                <svg viewBox="0 0 48 48" aria-hidden="true" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  {FEATURE_ICONS[index]}
                </svg>
              </span>
              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-foreground">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{feature.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      {/* The weekly budget */}
      <Band>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className={H2}>{w.weekly.title}</h2>
            <p className={cn(BODY, 'mt-6')}>{w.weekly.p1}</p>
            <p className={cn(BODY, 'mt-4')}>{w.weekly.p2}</p>
          </div>
          <WeekBudgetChart copy={w.weekly} />
        </div>
      </Band>

      {/* One day */}
      <Band tinted>
        <h2 className={H2}>{w.day.title}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {w.day.steps.map((step) => (
            <li key={step.time} className="rounded-3xl border border-border bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-primary-forest">{step.time}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-foreground">{w.day.outro}</p>
      </Band>

      {/* Three months */}
      <Band>
        <div className="max-w-2xl">
          <h2 className={H2}>{w.journey.title}</h2>
          <p className={cn(BODY, 'mt-6')}>{w.journey.intro}</p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3 md:items-end">
          {w.journey.months.map((month, index) => (
            <li
              key={month.title}
              className={cn('rounded-3xl border border-border bg-white p-7 shadow-sm', index === 1 && 'md:pb-14', index === 2 && 'md:pb-20')}
            >
              <p className="font-display text-sm font-bold text-primary-forest">
                {w.journey.monthLabel.replace('{n}', String(index + 1))}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">{month.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{month.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl leading-relaxed text-muted">{w.journey.note}</p>
      </Band>

      {/* Sources */}
      <section id="why-sources" className="scroll-mt-24 border-t border-border py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="font-display text-xl font-bold text-foreground">{w.sources.title}</h2>
          <p className="mt-2 text-muted">{w.sources.intro}</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {WHY_SOURCES.map((source) => (
              <li key={source.id}>
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary-forest">
                  {source.citation}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-4">
            <a href={pageFamilyPath('research', language)} className="font-medium text-primary-forest underline underline-offset-2">
              {w.sources.researchLink}
            </a>
          </p>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-8 text-center md:p-14">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">{w.cta.title}</h2>
            <p className="mx-auto mb-8 mt-4 max-w-lg text-lg text-white/90">{w.cta.subtext}</p>
            <StoreBadges className="justify-center" />
            <p className="mt-6 text-sm text-white/80">{w.cta.fineprint}</p>
          </div>
        </div>
      </section>
    </article>
  );
}
