import type { ReactNode } from 'react';
import { JsonLd } from '@/components/seo/JsonLd';
import { EmbedToolButton } from '@/components/tools/EmbedToolButton';
import { RelatedCalculators } from '@/components/tools/RelatedCalculators';
import { calculatorStructuredData } from '@/lib/calculator-structured-data';
import type { CalculatorTool } from '@/lib/calculator-tools';
import type { CalculatorSource, FaqItem } from '@/lib/calculators/types';
import { quizEntryUrl } from '@/lib/constants';
import { isEmbedTool } from '@/lib/embed-snippet';
import type { HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY } from '@/lib/tdee-content';

interface ShellCopy {
  metaDescription: string;
  h1: string;
  intro: string;
  how: { title: string; paragraphs: string[] };
  limits: { title: string; text: string };
  faqTitle: string;
  faq: FaqItem[];
}

/**
 * Layout shared by the BMI and protein pages: the tool, then how it is calculated, its limits,
 * the FAQ and its sources as plain text that needs no script to read, with the same call to
 * action as the TDEE page. `children` is the interactive tool; `extra` is optional content
 * after the FAQ (a link to a related article).
 */
export function CalculatorPageShell({
  tool,
  language,
  copy,
  sources,
  children,
  extra,
}: {
  tool: CalculatorTool;
  language: HomeLanguage;
  copy: ShellCopy;
  sources: CalculatorSource[];
  children: ReactNode;
  extra?: ReactNode;
}) {
  const shared = TDEE_COPY[language];
  // The quiz exists in Vietnamese and English; the other languages go to the English one.
  const quizUrl = quizEntryUrl(language === 'vi' ? 'vi' : 'en');

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd
        data={calculatorStructuredData({
          tool,
          language,
          name: copy.h1,
          description: copy.metaDescription,
          faq: copy.faq,
        })}
      />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <div className="mt-10">{children}</div>
        {isEmbedTool(tool) ? <EmbedToolButton tool={tool} language={language} /> : null}

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
          <div className="max-w-2xl">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground">{copy.how.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {copy.how.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="font-display text-2xl font-bold text-foreground">{copy.limits.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{copy.limits.text}</p>
            </section>

            <section className="mt-10">
              <h2 className="font-display text-2xl font-bold text-foreground">{copy.faqTitle}</h2>
              <div className="mt-4 space-y-6">
                {copy.faq.map((item) => (
                  <div key={item.question}>
                    <h3 className="text-lg font-semibold text-foreground">{item.question}</h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {extra}

            <section className="mt-10">
              <h2 className="font-display text-2xl font-bold text-foreground">{shared.sourcesTitle}</h2>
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

            <RelatedCalculators current={tool} language={language} />
          </div>

          <aside className="h-fit rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 sm:p-8">
            <h2 className="font-display text-xl font-bold text-foreground">{shared.cta.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{shared.cta.text}</p>
            <a
              href={quizUrl}
              className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary-forest px-6 text-base font-semibold text-white transition-colors hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
            >
              {shared.cta.button}
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
