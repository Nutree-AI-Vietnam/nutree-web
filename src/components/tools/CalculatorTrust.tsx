import { CALCULATOR_DISCLAIMER_TITLE } from '@/lib/calculator-disclaimer';
import type { CalculatorSource } from '@/lib/calculators/types';
import type { HomeLanguage } from '@/lib/intl-languages';
import { TOOLS_INDEX_COPY } from '@/lib/tools-index-content';

/**
 * Sources and the medical disclaimer, shared by every calculator page so a locale cannot ship
 * the tool without them. The disclaimer body is the tools-index note already written for that
 * language. Source links are the ones the tool's own content file lists.
 */
export function CalculatorTrust({
  language,
  sourcesTitle,
  sources,
  showDisclaimer = true,
  showSources = true,
}: {
  language: HomeLanguage;
  sourcesTitle: string;
  sources: CalculatorSource[];
  /** The TDEE page already has its own limits disclaimer, so it skips this second one. */
  showDisclaimer?: boolean;
  /** When the formula section already lists the sources, the second list is left out. */
  showSources?: boolean;
}) {
  return (
    <>
      {showDisclaimer ? (
        <section className="mt-10" aria-labelledby="calculator-disclaimer">
          <h2 id="calculator-disclaimer" className="font-display text-2xl font-bold text-foreground">
            {CALCULATOR_DISCLAIMER_TITLE[language]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{TOOLS_INDEX_COPY[language].note}</p>
        </section>
      ) : null}

      {showSources ? (
        <section className="mt-6" aria-labelledby="calculator-sources">
          <h2 id="calculator-sources" className="font-display text-2xl font-bold text-foreground">
            {sourcesTitle}
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {sources.map((source) => (
              <li key={source.href} lang={source.lang ?? 'en'}>
                <a
                  href={source.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </>
  );
}
