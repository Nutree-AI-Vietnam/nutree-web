import Link from 'next/link';
import { ContentByline } from '@/components/editorial/ContentByline';
import { EditorialDisclosure } from '@/components/editorial/EditorialDisclosure';
import { JsonLd } from '@/components/seo/JsonLd';
import { CalculatorTrust } from '@/components/tools/CalculatorTrust';
import { EmbedToolButton } from '@/components/tools/EmbedToolButton';
import { RelatedCalculators } from '@/components/tools/RelatedCalculators';
import { TdeeCalculator } from '@/components/tools/TdeeCalculator';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { CALCULATOR_DOWNLOAD_CTA } from '@/lib/calculator-download-cta';
import { calculatorStructuredData } from '@/lib/calculator-structured-data';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY, TDEE_SOURCES, type TdeeGuide, type TdeeReferenceTables } from '@/lib/tdee-content';
import { tdeeNextHrefs } from '@/lib/tdee-next';

const sectionHeadingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2';

const tableWrapClass = 'mt-4 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white';

function formatGuideNumber(value: number, language: HomeLanguage): string {
  return value.toLocaleString(language === 'vi' ? 'vi-VN' : numberLocale(language));
}

function structuredData(language: HomeLanguage) {
  const copy = TDEE_COPY[language];
  return calculatorStructuredData({
    tool: 'tdee',
    language,
    name: copy.h1,
    description: copy.metaDescription,
    faq: copy.guide?.faq ?? [],
  });
}

/**
 * The TDEE calculator page in one language: the tool, then how it is calculated, its limits and
 * its sources as plain text that needs no script to read. English, Spanish, Vietnamese, Indonesian,
 * Malay, Thai and Japanese add an explainer under the calculator; other languages leave that block out.
 */
export function TdeeCalculatorPage({ language }: { language: HomeLanguage }) {
  const copy = TDEE_COPY[language];
  const downloadCta = CALCULATOR_DOWNLOAD_CTA[language];
  const guide = copy.guide;

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={structuredData(language)} />
      <div className="container mx-auto px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-4xl">
            {copy.h1}
          </h1>
          <p className="mt-2 text-base leading-snug text-muted">{copy.intro}</p>
          <ContentByline language={language} />
          <EditorialDisclosure language={language} />
        </header>

        <div className="mt-4">
          <TdeeCalculator language={language} />
        </div>
        <EmbedToolButton tool="tdee" language={language} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
          <div className="min-w-0 max-w-2xl">
            {guide ? <MeaningSection guide={guide} /> : null}

            <section className={guide ? 'mt-10' : undefined}>
              <h2 id="how-it-works" className={sectionHeadingClass}>
                {copy.how.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {copy.how.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {guide ? <GuideAfterFormula guide={guide} language={language} /> : null}

            <CalculatorTrust
              language={language}
              sourcesTitle={copy.sourcesTitle}
              sources={[...TDEE_SOURCES]}
              showDisclaimer={false}
            />

            <section className="mt-10">
              <h2 id="limits" className={sectionHeadingClass}>
                {copy.limits.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{copy.limits.text}</p>
            </section>

            {guide ? <FaqSection guide={guide} /> : null}
            {guide ? <NextSteps guide={guide} language={language} /> : null}

            <RelatedCalculators current="tdee" language={language} />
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

function MeaningSection({ guide }: { guide: TdeeGuide }) {
  return (
    <section>
      <h2 id="what-it-means" className={sectionHeadingClass}>
        {guide.meaningTitle}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{guide.meaning}</p>
    </section>
  );
}

function GuideAfterFormula({ guide, language }: { guide: TdeeGuide; language: HomeLanguage }) {
  return (
    <>
      <h2 id="activity-levels" className="mt-10 scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {guide.activityTitle}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{guide.activityIntro}</p>
      <div className={tableWrapClass}>
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="sr-only">{guide.activityTitle}</caption>
          <thead className="bg-primary-forest/[0.04]">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {guide.activityHeaders.level}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {guide.activityHeaders.band}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {guide.activityHeaders.midpoint}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {guide.activityHeaders.examples}
              </th>
            </tr>
          </thead>
          <tbody>
            {guide.activityRows.map((row) => (
              <tr key={row.level} className="border-t border-primary-forest/10">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                  {row.level}
                </th>
                <td className="px-4 py-3 text-muted">{row.band}</td>
                <td className="px-4 py-3 text-muted">{row.midpoint}</td>
                <td className="px-4 py-3 text-muted">{row.examples}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-base leading-relaxed text-muted">{guide.activityNote}</p>

      <h2 id="worked-example" className="mt-10 scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {guide.exampleTitle}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
        {guide.example.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {guide.referenceTables ? <ReferenceTables tables={guide.referenceTables} language={language} /> : null}

      <h2 id="how-to-use" className="mt-10 scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {guide.useTitle}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
        {guide.use.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}

function ReferenceTables({ tables, language }: { tables: TdeeReferenceTables; language: HomeLanguage }) {
  const headers = [
    tables.headers.weight,
    tables.headers.bmr,
    tables.headers.tdeeLight,
    tables.headers.cut,
    tables.headers.tdeeModerate,
    tables.headers.protein,
  ];

  return (
    <section className="mt-10 min-w-0">
      <h2 id={tables.headingId ?? 'bang-tdee-tham-khao'} className={sectionHeadingClass}>
        {tables.title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{tables.intro}</p>
      {tables.tables.map((table) => (
        <div key={table.caption} className={tableWrapClass}>
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <caption className="px-4 py-3 text-left text-base font-semibold text-foreground">{table.caption}</caption>
            <thead className="bg-primary-forest/[0.04]">
              <tr>
                {headers.map((header) => (
                  <th key={header} scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={`${table.caption}-${row.weightKg}`} className="border-t border-primary-forest/10">
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                    {row.weightKg} kg
                  </th>
                  <td className="px-4 py-3 tabular-nums text-muted">{formatGuideNumber(row.bmr, language)}</td>
                  <td className="px-4 py-3 tabular-nums text-muted">{formatGuideNumber(row.tdeeLight, language)}</td>
                  <td className="px-4 py-3 tabular-nums text-muted">{formatGuideNumber(row.cut, language)}</td>
                  <td className="px-4 py-3 tabular-nums text-muted">{formatGuideNumber(row.tdeeModerate, language)}</td>
                  <td className="px-4 py-3 tabular-nums text-muted">
                    {row.proteinLow}–{row.proteinHigh}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <p className="mt-4 text-base leading-relaxed text-muted">{tables.note}</p>
    </section>
  );
}

function FaqSection({ guide }: { guide: TdeeGuide }) {
  return (
    <section className="mt-10">
      <h2 id="faq" className={sectionHeadingClass}>
        {guide.faqTitle}
      </h2>
      {guide.faqIntro ? <p className="mt-4 text-base leading-relaxed text-muted">{guide.faqIntro}</p> : null}
      <div className="mt-4 space-y-6">
        {guide.faq.map((item) => (
          <div key={item.question}>
            <h3 className="text-lg font-semibold text-foreground">{item.question}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function NextSteps({ guide, language }: { guide: TdeeGuide; language: HomeLanguage }) {
  const { next } = guide;
  const hrefs = tdeeNextHrefs(language);
  return (
    <section className="mt-10">
      <h2 id="next-steps" className={sectionHeadingClass}>
        {guide.nextTitle}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        {next.before}
        <Link href={hrefs.macro} className={linkClass}>
          {next.macro}
        </Link>
        {next.between}
        <Link href={hrefs.protein} className={linkClass}>
          {next.protein}
        </Link>
        {next.after}
        <Link href={hrefs.third} className={linkClass}>
          {next.banking}
        </Link>
        {next.end}
        {language === 'en' && next.micronutrient ? (
          <>
            {next.micronutrientBefore}
            <Link href="/en/micronutrient-calculator" className={linkClass}>
              {next.micronutrient}
            </Link>
            {next.micronutrientAfter}
          </>
        ) : null}
        {language === 'en' && next.caloriesBurned ? (
          <>
            {next.caloriesBurnedBefore}
            <Link href="/en/calories-burned-calculator" className={linkClass}>
              {next.caloriesBurned}
            </Link>
            {next.caloriesBurnedAfter}
          </>
        ) : null}
        {language === 'en' && next.calorieDeficit ? (
          <>
            {next.calorieDeficitBefore}
            <Link href="/en/calorie-deficit-calculator" className={linkClass}>
              {next.calorieDeficit}
            </Link>
            {next.calorieDeficitAfter}
          </>
        ) : null}
        {language === 'en' && next.compare ? (
          <>
            {next.compareBefore}
            <Link href="/en/compare/myfitnesspal-alternative" className={linkClass}>
              {next.compare}
            </Link>
            {next.compareAfter}
          </>
        ) : null}
        {language === 'es' && next.bodyFat ? (
          <>
            {next.bodyFatBefore}
            <Link href="/es/body-fat-calculator" className={linkClass}>
              {next.bodyFat}
            </Link>
            {next.bodyFatAfter}
          </>
        ) : null}
        {language === 'vi' && next.mealPlan ? (
          <>
            {next.mealPlanBefore}
            <Link href="/thuc-don-giam-can" className={linkClass}>
              {next.mealPlan}
            </Link>
            {next.mealPlanAfter}
          </>
        ) : null}
        {language === 'vi' && next.article ? (
          <>
            {next.articleBefore}
            <Link href="/blog/tdee-la-gi" className={linkClass}>
              {next.article}
            </Link>
            {next.articleAfter}
          </>
        ) : null}
        {language === 'es' && next.article ? (
          <>
            {next.articleBefore}
            <Link href="/es/blog/que-es-el-tdee-y-como-calcularlo" className={linkClass}>
              {next.article}
            </Link>
            {next.articleAfter}
          </>
        ) : null}
        {language === 'ja' && next.article ? (
          <>
            {next.articleBefore}
            <Link href="/ja/blog/tdee-keisan-hoho" className={linkClass}>
              {next.article}
            </Link>
            {next.articleAfter}
          </>
        ) : null}
        {next.bmi ? (
          <>
            {next.bmiBefore}
            <Link href={hrefs.bmi} className={linkClass}>
              {next.bmi}
            </Link>
            {next.bmiAfter}
          </>
        ) : null}
      </p>
    </section>
  );
}
