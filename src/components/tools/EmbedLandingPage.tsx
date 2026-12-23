import Link from 'next/link';
import { EmbedSnippetCard } from '@/components/tools/EmbedSnippetCard';
import { SITE_CONFIG } from '@/lib/constants';
import { toolsIndexPath } from '@/lib/calculator-tools';
import {
  EMBED_LANDING_COPY,
  EMBED_LANDING_TOOLS,
  embedLandingCalculatorHref,
  type EmbedLandingLanguage,
} from '@/lib/embed-landing-content';
import { buildEmbedSnippet, embedToolLabel } from '@/lib/embed-snippet';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

/**
 * Indexable landing page for publishers. Live previews load the noindex widget routes.
 * The visible credit is the brand name only.
 */
export function EmbedLandingPage({ language }: { language: EmbedLandingLanguage }) {
  const copy = EMBED_LANDING_COPY[language];
  const toolsHref = toolsIndexPath(language);

  return (
    <div className="bg-[#EEF4F0]">
      <article className="container mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 md:pt-32">
        <header>
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.howTitle}</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted">
            {copy.how.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-base leading-relaxed text-muted">{copy.sizeNote}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {copy.creditBefore}
            <a href={SITE_CONFIG.url} rel="nofollow noopener noreferrer" className={linkClass}>
              Nutree
            </a>
            {'. '}
            <Link href={toolsHref} className={linkClass}>
              {copy.toolsHubLabel}
            </Link>
          </p>
        </section>

        {EMBED_LANDING_TOOLS.map((tool) => {
          const name = tool === 'tdee' ? copy.tdeeName : copy.bmiName;
          const previewSrc = `/embed/${tool}?lang=${language}`;
          const snippet = buildEmbedSnippet(tool, language);
          const calculatorHref = embedLandingCalculatorHref(tool, language);
          return (
            <section key={tool} className="mt-12">
              <h2 className="font-display text-2xl font-bold text-foreground">{name}</h2>
              <p className="mt-3 text-sm text-muted">{copy.previewTitle}</p>
              <iframe
                src={previewSrc}
                title={embedToolLabel(tool, language)}
                width="100%"
                height={520}
                loading="lazy"
                className="mt-3 w-full rounded-3xl bg-white ring-1 ring-primary-forest/10"
              />
              <p className="mt-6 text-sm font-semibold text-foreground">{copy.snippetTitle}</p>
              <EmbedSnippetCard snippet={snippet} copyLabel={copy.copyLabel} copiedLabel={copy.copiedLabel} />
              <p className="mt-4">
                <Link href={calculatorHref} className={linkClass}>
                  {copy.openCalculator}
                </Link>
              </p>
            </section>
          );
        })}
      </article>
    </div>
  );
}
