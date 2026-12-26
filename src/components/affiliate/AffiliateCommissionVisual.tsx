import type { AffiliateCopy } from '@/lib/affiliate-content';

function StepArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      width="24"
      height="24"
    >
      <path
        d="M5 12h12M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AffiliateCommissionVisual({ copy }: { copy: AffiliateCopy }) {
  return (
    <section className="mt-10" aria-labelledby="how-commission-works">
      <h2 id="how-commission-works" className="font-display text-2xl font-bold text-foreground">
        {copy.commissionTitle}
      </h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3 md:gap-x-12">
        {copy.commissionSteps.map((step, index) => (
          <li key={step} className="relative">
            <article className="flex h-full flex-col rounded-[28px] border border-primary-forest/10 bg-white p-5 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-forest text-sm font-bold text-white">
                {index + 1}
              </span>
              <p className="mt-4 text-base leading-relaxed text-muted">{step}</p>
            </article>
            {index < copy.commissionSteps.length - 1 ? (
              <span className="pointer-events-none absolute -right-9 top-1/2 hidden -translate-y-1/2 text-primary-teal md:block">
                <StepArrow />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="mt-6 rounded-[28px] border border-primary-forest/10 bg-white p-5 shadow-sm sm:p-6">
        <p className="text-sm font-semibold text-primary-forest">{copy.exampleLabel}</p>
        <p className="mt-3 text-base leading-relaxed text-muted">{copy.exampleLead}</p>
        <ul className="mt-4 space-y-2 text-base leading-relaxed text-foreground">
          <li>{copy.exampleOne}</li>
          <li>{copy.exampleTen}</li>
          <li>{copy.exampleHundred}</li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted">{copy.exampleDisclaimer}</p>
      </div>
    </section>
  );
}
