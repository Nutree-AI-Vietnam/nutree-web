import { JsonLd } from '@/components/seo/JsonLd';
import { EmbedToolButton } from '@/components/tools/EmbedToolButton';
import { RelatedCalculators } from '@/components/tools/RelatedCalculators';
import { TdeeCalculator } from '@/components/tools/TdeeCalculator';
import { quizEntryUrl, SITE_CONFIG } from '@/lib/constants';
import { htmlLang, type HomeLanguage } from '@/lib/intl-languages';
import { ORGANIZATION_ID } from '@/lib/structured-data';
import { TDEE_COPY, TDEE_PATH, TDEE_SOURCES } from '@/lib/tdee-content';

function structuredData(language: HomeLanguage) {
  const copy = TDEE_COPY[language];
  const url = `${SITE_CONFIG.url}${TDEE_PATH[language]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${url}#calculator`,
        name: copy.h1,
        url,
        description: copy.metaDescription,
        inLanguage: htmlLang(language),
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: `${SITE_CONFIG.url}${language === 'vi' ? '/' : `/${language}`}` },
          { '@type': 'ListItem', position: 2, name: copy.h1, item: url },
        ],
      },
    ],
  };
}

/**
 * The TDEE calculator page in one language: the tool, then how it is calculated, its limits and
 * its sources as plain text that needs no script to read.
 */
export function TdeeCalculatorPage({ language }: { language: HomeLanguage }) {
  const copy = TDEE_COPY[language];
  // The quiz exists in Vietnamese and English; the other languages go to the English one.
  const quizUrl = quizEntryUrl(language === 'vi' ? 'vi' : 'en');

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={structuredData(language)} />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <div className="mt-10">
          <TdeeCalculator language={language} />
        </div>
        <EmbedToolButton tool="tdee" language={language} />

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
              <h2 className="font-display text-2xl font-bold text-foreground">{copy.sourcesTitle}</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted" lang="en">
                {TDEE_SOURCES.map((source) => (
                  <li key={source.href}>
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
