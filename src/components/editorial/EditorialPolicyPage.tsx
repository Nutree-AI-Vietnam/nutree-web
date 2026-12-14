import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { EDITORIAL_COPY, editorialStructuredData, type EditorialLanguage } from '@/lib/editorial-policy-content';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

/**
 * Editorial policy. One H1. Copy states the team byline, the food tables articles already cite,
 * the app-log aggregate rule, and that the pages are not medical advice. No named reviewer.
 */
export function EditorialPolicyPage({ language }: { language: EditorialLanguage }) {
  const copy = EDITORIAL_COPY[language];

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={editorialStructuredData(language)} />
      <article className="container mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 md:pt-32">
        <header>
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.bylineTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.byline.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.numbersTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.numbers.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="mt-6 font-display text-xl font-bold text-foreground">{copy.sourcesTitle}</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
            {copy.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} className={linkClass} rel="noopener noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.logsTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.logs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link href={copy.logsExampleHref} className={linkClass}>
                {copy.logsExampleLabel}
              </Link>
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.updatesTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.updates.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.limitsTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.limits.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.relatedTitle}</h2>
          <ul className="mt-4 space-y-2 text-base">
            {copy.related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
