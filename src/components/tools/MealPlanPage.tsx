import Link from 'next/link';
import { ContentByline } from '@/components/editorial/ContentByline';
import { EditorialDisclosure } from '@/components/editorial/EditorialDisclosure';
import { JsonLd } from '@/components/seo/JsonLd';
import { MealPlanTool } from '@/components/tools/MealPlanTool';
import { RelatedToolLinks } from '@/components/tools/RelatedCalculators';
import { StoreBadges } from '@/components/ui/StoreBadges';
import {
  MEAL_PLAN_COPY,
  MEAL_PLAN_HALL_HREF,
  MEAL_PLAN_SOURCES,
  mealPlanStructuredData,
} from '@/lib/meal-plan-content';
import { mealPlanRelatedLinks, VIETNAMESE_RELATED_TOOLS_HEADING } from '@/lib/vietnamese-tool-links';

const linkClass = 'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

/**
 * Vietnamese meal-plan page. One limits section is the only medical disclaimer.
 * FAQ markup uses the same questions rendered below.
 */
export function MealPlanPage() {
  const copy = MEAL_PLAN_COPY;

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={mealPlanStructuredData()} />
      <div className="container mx-auto px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-4xl">{copy.h1}</h1>
          <p className="mt-2 text-base leading-snug text-muted">{copy.intro}</p>
          <ContentByline language="vi" className="mt-2 text-sm text-primary-forest" />
          <EditorialDisclosure language="vi" />
        </header>

        <div className="mt-4">
          <MealPlanTool />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
          <div className="max-w-2xl">
            <section>
              <h2 id="how-it-works" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
                {copy.how.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {copy.how.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  {copy.how.hallBefore}
                  <a href={MEAL_PLAN_HALL_HREF} className={linkClass} rel="noopener noreferrer" target="_blank">
                    {copy.how.hallLink}
                  </a>
                  {copy.how.hallAfter}
                </p>
              </div>
              <section className="mt-6" aria-labelledby="meal-plan-sources">
                <h3 id="meal-plan-sources" className="font-display text-xl font-bold text-foreground">
                  {copy.sourcesTitle}
                </h3>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
                  {MEAL_PLAN_SOURCES.map((source) => (
                    <li key={source.href} lang={source.lang}>
                      {source.href.startsWith('/') ? (
                        <Link href={source.href} className={linkClass}>
                          {source.label}
                        </Link>
                      ) : (
                        <a href={source.href} className={linkClass} rel="noopener noreferrer" target="_blank">
                          {source.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            </section>

            <section className="mt-10">
              <h2 id="limits" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
                {copy.limits.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{copy.limits.text}</p>
            </section>

            <section className="mt-10">
              <h2 id="faq" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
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

            <RelatedToolLinks label={VIETNAMESE_RELATED_TOOLS_HEADING} links={mealPlanRelatedLinks()} />
          </div>

          <aside className="h-fit rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 sm:p-8">
            <h2 id="download-app" className="scroll-mt-6 font-display text-xl font-bold text-foreground">
              {copy.cta.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{copy.cta.text}</p>
            <p className="mt-6 text-sm font-medium text-foreground">{copy.cta.button}</p>
            <div className="mt-3">
              <StoreBadges size="sm" placement="calculator_sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
