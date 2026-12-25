import type { ReactNode } from 'react';
import Link from 'next/link';
import { ContentByline } from '@/components/editorial/ContentByline';
import { EditorialDisclosure } from '@/components/editorial/EditorialDisclosure';
import { JsonLd } from '@/components/seo/JsonLd';
import { CalculatorTrust } from '@/components/tools/CalculatorTrust';
import { EmbedToolButton } from '@/components/tools/EmbedToolButton';
import { RelatedCalculators } from '@/components/tools/RelatedCalculators';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { CALCULATOR_DOWNLOAD_CTA } from '@/lib/calculator-download-cta';
import { calculatorStructuredData } from '@/lib/calculator-structured-data';
import type { CalculatorTool } from '@/lib/calculator-tools';
import type { CalculatorSource, FaqItem } from '@/lib/calculators/types';
import { isEmbedTool } from '@/lib/embed-snippet';
import type { HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY } from '@/lib/tdee-content';

const sectionHeadingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';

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
  afterTool,
}: {
  tool: CalculatorTool;
  language: HomeLanguage;
  copy: ShellCopy;
  sources: CalculatorSource[];
  children: ReactNode;
  extra?: ReactNode;
  /** Optional block directly under the tool, before the how-it-works section. */
  afterTool?: ReactNode;
}) {
  const shared = TDEE_COPY[language];
  const downloadCta = CALCULATOR_DOWNLOAD_CTA[language];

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
      <div className="container mx-auto px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-4xl">
            {copy.h1}
          </h1>
          <p className="mt-2 text-base leading-snug text-muted">{copy.intro}</p>
          <ContentByline language={language} />
          <EditorialDisclosure language={language} />
        </header>

        <div className="mt-4">{children}</div>
        {isEmbedTool(tool) ? <EmbedToolButton tool={tool} language={language} /> : null}
        {afterTool}

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
          <div className="min-w-0 max-w-2xl">
            <section>
              <h2 id="how-it-works" className={sectionHeadingClass}>
                {copy.how.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {copy.how.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{renderLinkedText(paragraph)}</p>
                ))}
              </div>
              <CalculatorTrust
                language={language}
                sourcesTitle={shared.sourcesTitle}
                sources={sources}
                showDisclaimer={false}
              />
            </section>

            <section className="mt-10">
              <h2 id="limits" className={sectionHeadingClass}>
                {copy.limits.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{copy.limits.text}</p>
            </section>

            <section className="mt-10">
              <h2 id="faq" className={sectionHeadingClass}>
                {copy.faqTitle}
              </h2>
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

            <CalculatorTrust language={language} sourcesTitle={shared.sourcesTitle} sources={sources} showSources={false} />

            <RelatedCalculators current={tool} language={language} />
          </div>

          <aside className="h-fit rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 sm:p-8">
            <h2 id="download-app" className="scroll-mt-6 font-display text-xl font-bold text-foreground">
              {downloadCta.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{downloadCta.text}</p>
            <p className="mt-6 text-sm font-medium text-foreground">{downloadCta.button}</p>
            <div className="mt-3">
              <StoreBadges size="sm" placement="calculator_sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** Turns `[label](/path)` in a how-it-works paragraph into a crawlable link. Other text stays text. */
function renderLinkedText(text: string): ReactNode {
  const matches = [...text.matchAll(/\[([^\]]+)\]\((\/[^)\s]+)\)/g)];
  if (matches.length === 0) return text;

  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const match of matches) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    const label = match[1];
    const href = match[2];
    nodes.push(
      <Link
        key={`${href}-${index}`}
        href={href}
        className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2"
      >
        {label}
      </Link>
    );
    cursor = index + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}
