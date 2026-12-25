import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { CALCULATOR_DOWNLOAD_CTA } from '@/lib/calculator-download-cta';
import { calculatorName } from '@/lib/calculator-content';
import { calculatorPath, type CalculatorTool } from '@/lib/calculator-tools';
import { quizEntryUrl, SITE_CONFIG } from '@/lib/constants';
import { COMPARE_CONTENT, competitorName } from '@/lib/compare/content';
import { COMPARE_LABELS, formatCheckedDate, type CompareLabels } from '@/lib/compare/labels';
import { compareIndexPath, comparePath, competitorsIn, type CompareLanguage, type CompetitorId } from '@/lib/compare/registry';
import { compareStructuredData } from '@/lib/compare/structured-data';
import { NUTREE_FACTS, NUTREE_OPTIONAL_FACTS } from '@/lib/compare/nutree-facts';
import { FACT_KEYS, OPTIONAL_FACT_KEYS, type CompetitorFact, type FactValue } from '@/lib/compare/types';
import { TDEE_COPY } from '@/lib/tdee-content';

/** Calculators linked from every comparison: the ones people reach for when choosing a daily target. */
const RELATED_TOOLS: readonly CalculatorTool[] = ['tdee', 'calorie-deficit', 'macro'];

function cellText(fact: FactValue & Partial<Pick<CompetitorFact, 'tier'>>, labels: CompareLabels): string {
  if (fact.status === 'yes') {
    if (fact.detail) return fact.detail;
    return fact.tier === 'paid' ? labels.status.yesPaid : labels.status.yes;
  }
  return fact.status === 'no' ? labels.status.no : labels.status.unknown;
}

const LINK_CLASS = 'underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';
const H2_CLASS = 'font-display text-2xl font-bold text-foreground';

/**
 * One "<app> alternative" page in one language: the short answer, the table built from the facts
 * files, where the competitor is stronger, what Nutree does differently, the price model in words,
 * who each suits, the FAQ, the sources with the day they were checked, and the quiz call to action.
 * The competitor's official pages are linked only in the sources list, with rel="nofollow noopener".
 */
export async function ComparePage({ id, language }: { id: CompetitorId; language: CompareLanguage }) {
  const { facts, copy: allCopy } = await COMPARE_CONTENT[id].content();
  const copy = allCopy[language];
  if (!copy) return null;
  const labels = COMPARE_LABELS[language];
  const name = facts.name;
  const shared = TDEE_COPY[language];
  const quizUrl = quizEntryUrl(language === 'vi' ? 'vi' : 'en');
  const storeCta = language === 'en' && id === 'myfitnesspal' ? CALCULATOR_DOWNLOAD_CTA.en : null;
  const sourceNumber = (sourceId: string) => facts.sources.findIndex((source) => source.id === sourceId) + 1;
  const others = competitorsIn(language).filter((other) => other !== id);

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd
        data={compareStructuredData({
          id,
          language,
          name: copy.h1,
          description: copy.metaDescription,
          breadcrumb: labels.breadcrumb,
          faq: copy.faq,
          sources: facts.sources,
        })}
      />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">{copy.h1}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <div className="mt-12 max-w-3xl space-y-12">
          <section>
            <h2 className={H2_CLASS}>{labels.answerTitle}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              {copy.answer.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>{labels.glanceTitle}</h2>
            <div className="mt-4 overflow-x-auto rounded-3xl bg-white ring-1 ring-primary-forest/10">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm sm:text-base">
                <caption className="sr-only">{labels.glanceTitle}</caption>
                <thead>
                  <tr className="border-b border-primary-forest/10 text-foreground">
                    <th scope="col" className="px-4 py-3 font-semibold">{labels.featureHeading}</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Nutree</th>
                    <th scope="col" className="px-4 py-3 font-semibold">{labels.appColumn(name)}</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {FACT_KEYS.map((key) => (
                    <tr key={key} className="border-b border-primary-forest/5 align-top last:border-0">
                      <th scope="row" className="px-4 py-3 font-medium text-foreground">{labels.rows[key]}</th>
                      <td className="px-4 py-3">{cellText(NUTREE_FACTS[key], labels)}</td>
                      <td className="px-4 py-3">{cellText(facts.facts[key], labels)}</td>
                    </tr>
                  ))}
                  {OPTIONAL_FACT_KEYS.map((key) => (
                    <tr key={key} className="border-b border-primary-forest/5 align-top">
                      <th scope="row" className="px-4 py-3 font-medium text-foreground">{labels.rows[key]}</th>
                      <td className="px-4 py-3">{cellText(NUTREE_OPTIONAL_FACTS[key], labels)}</td>
                      <td className="px-4 py-3">{cellText(facts.facts[key] ?? { status: 'unknown' }, labels)}</td>
                    </tr>
                  ))}
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-3 font-medium text-foreground">{labels.plansRow}</th>
                    <td className="px-4 py-3">{labels.nutreePlanCell}</td>
                    <td className="px-4 py-3">{copy.competitorPlanCell}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{labels.glanceCaption}</p>
          </section>

          <section>
            <h2 className={H2_CLASS}>{labels.strongerTitle(name)}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{copy.strongerIntro}</p>
            <ul className="mt-5 space-y-5">
              {copy.stronger.map((point) => (
                <li key={point.title} className="rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10">
                  <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">
                    {point.text}
                    {point.sourceIds.map((sourceId) => (
                      <sup key={sourceId} className="ml-1">
                        <a href={`#source-${sourceId}`} className={LINK_CLASS}>
                          [{sourceNumber(sourceId)}]
                        </a>
                      </sup>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>{labels.differentTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{labels.differentIntro}</p>
            <ul className="mt-5 space-y-5">
              {labels.differentPoints.map((point) => (
                <li key={point.title}>
                  <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{point.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>{labels.priceTitle}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              <p>{labels.nutreePlan}</p>
              <p>{copy.competitorPlan}</p>
              <p>{labels.pricePointer(name)}</p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="font-semibold text-foreground">{labels.nutreeStoresLabel}:</span>
                <a href={SITE_CONFIG.stores.appStore} rel="noopener noreferrer" target="_blank" className={LINK_CLASS}>
                  App Store
                </a>
                <a href={SITE_CONFIG.stores.googlePlay} rel="noopener noreferrer" target="_blank" className={LINK_CLASS}>
                  Google Play
                </a>
              </p>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>{labels.suitsTitle}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10">
                <h3 className="text-lg font-semibold text-foreground">{labels.suitsCompetitor(name)}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
                  {copy.suits.competitor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10">
                <h3 className="text-lg font-semibold text-foreground">{labels.suitsNutree}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
                  {copy.suits.nutree.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>{labels.faqTitle}</h2>
            <div className="mt-4 space-y-6">
              {copy.faq.map((item) => (
                <div key={item.question}>
                  <h3 className="text-lg font-semibold text-foreground">{item.question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <p className="text-sm leading-relaxed text-muted">{labels.healthNote}</p>

          <section id="sources">
            <h2 className={H2_CLASS}>{labels.sourcesTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{labels.sourcesIntro}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
              {facts.sources.map((source) => (
                <li key={source.id} id={`source-${source.id}`} lang="en">
                  <a href={source.url} rel="nofollow noopener" target="_blank" className={LINK_CLASS}>
                    {source.title}
                  </a>
                  <span lang={language}>
                    {' '}
                    {labels.checked(formatCheckedDate(language, source.checked))}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-muted">{copy.trademark}</p>
          </section>

          <nav aria-label={labels.moreTitle}>
            <h2 className={H2_CLASS}>{labels.moreTitle}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {others.map((other) => (
                <li key={other}>
                  <Link href={comparePath(other, language)} className="inline-flex min-h-11 items-center rounded-full border border-primary-forest/20 bg-white px-5 text-base font-semibold text-primary-forest transition-colors hover:border-primary-forest/50">
                    {competitorName(other, language)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={compareIndexPath(language)} className="inline-flex min-h-11 items-center rounded-full bg-primary-forest px-5 text-base font-semibold text-white transition-colors hover:bg-primary-emerald">
                  {labels.allComparisons}
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-base leading-relaxed text-muted">{labels.calculatorsIntro}</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {RELATED_TOOLS.map((tool) => (
                <li key={tool}>
                  <Link href={calculatorPath(tool, language)} className="inline-flex min-h-11 items-center rounded-full border border-primary-forest/20 bg-white px-5 text-base font-semibold text-primary-forest transition-colors hover:border-primary-forest/50">
                    {calculatorName(tool, language)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <aside className="rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 sm:p-8">
            {storeCta ? (
              <>
                <h2 className="font-display text-xl font-bold text-foreground">{storeCta.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{storeCta.text}</p>
                <p className="mt-6 text-sm font-medium text-foreground">{storeCta.button}</p>
                <div className="mt-3">
                  <StoreBadges size="sm" placement="compare_cta" />
                </div>
              </>
            ) : (
              <>
                <h2 className="font-display text-xl font-bold text-foreground">{shared.cta.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{shared.cta.text}</p>
                <a
                  href={quizUrl}
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary-forest px-6 text-base font-semibold text-white transition-colors hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
                >
                  {shared.cta.button}
                </a>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
