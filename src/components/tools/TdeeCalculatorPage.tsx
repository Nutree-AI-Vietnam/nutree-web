import Link from 'next/link';
import { ContentByline } from '@/components/editorial/ContentByline';
import { JsonLd } from '@/components/seo/JsonLd';
import { CalculatorTrust } from '@/components/tools/CalculatorTrust';
import { EmbedToolButton } from '@/components/tools/EmbedToolButton';
import { RelatedCalculators } from '@/components/tools/RelatedCalculators';
import { TdeeCalculator } from '@/components/tools/TdeeCalculator';
import { calculatorStructuredData } from '@/lib/calculator-structured-data';
import { quizEntryUrl } from '@/lib/constants';
import type { HomeLanguage } from '@/lib/intl-languages';
import { TDEE_COPY, TDEE_SOURCES, type TdeeGuide } from '@/lib/tdee-content';
import { tdeeNextHrefs } from '@/lib/tdee-next';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2';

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
 * its sources as plain text that needs no script to read. English and Spanish add an explainer
 * under the calculator; other languages leave that block out.
 */
export function TdeeCalculatorPage({ language }: { language: HomeLanguage }) {
  const copy = TDEE_COPY[language];
  const guide = copy.guide;
  // The quiz exists in Vietnamese and English; the other languages go to the English one.
  const quizUrl = quizEntryUrl(language === 'vi' ? 'vi' : 'en');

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
        </header>

        <div className="mt-4">
          <TdeeCalculator language={language} />
        </div>
        <EmbedToolButton tool="tdee" language={language} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
          <div className="max-w-2xl">
            {guide ? <MeaningSection guide={guide} /> : null}

            <section className={guide ? 'mt-10' : undefined}>
              <h2 className="font-display text-2xl font-bold text-foreground">{copy.how.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {copy.how.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {guide ? <GuideAfterFormula guide={guide} /> : null}

            <CalculatorTrust
              language={language}
              sourcesTitle={copy.sourcesTitle}
              sources={[...TDEE_SOURCES]}
              showDisclaimer={false}
            />

            <section className="mt-10">
              <h2 className="font-display text-2xl font-bold text-foreground">{copy.limits.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{copy.limits.text}</p>
            </section>

            {guide ? <FaqSection guide={guide} /> : null}
            {guide ? <NextSteps guide={guide} language={language} /> : null}

            <RelatedCalculators current="tdee" language={language} />
          </div>

          <aside className="h-fit rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 sm:p-8">
            <h2 className="font-display text-xl font-bold text-foreground">{copy.cta.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{copy.cta.text}</p>
            <a
              href={quizUrl}
              className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary-forest px-6 text-base font-semibold text-white transition-colors hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
            >
              {copy.cta.button}
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}

function MeaningSection({ guide }: { guide: TdeeGuide }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-foreground">{guide.meaningTitle}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{guide.meaning}</p>
    </section>
  );
}

function GuideAfterFormula({ guide }: { guide: TdeeGuide }) {
  return (
    <>
      <h2 className="mt-10 font-display text-2xl font-bold text-foreground">{guide.activityTitle}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{guide.activityIntro}</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white">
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

      <h2 className="mt-10 font-display text-2xl font-bold text-foreground">{guide.exampleTitle}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
        {guide.example.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-foreground">{guide.useTitle}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
        {guide.use.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}

function FaqSection({ guide }: { guide: TdeeGuide }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-bold text-foreground">{guide.faqTitle}</h2>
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
      <h2 className="font-display text-2xl font-bold text-foreground">{guide.nextTitle}</h2>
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
        {language === 'es' && next.bodyFat ? (
          <>
            {next.bodyFatBefore}
            <Link href="/es/body-fat-calculator" className={linkClass}>
              {next.bodyFat}
            </Link>
            {next.bodyFatAfter}
          </>
        ) : null}
      </p>
    </section>
  );
}
