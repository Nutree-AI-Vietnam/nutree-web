import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { competitorName, competitorSummary } from '@/lib/compare/content';
import { COMPARE_LABELS } from '@/lib/compare/labels';
import { comparePath, competitorsIn, type CompareLanguage } from '@/lib/compare/registry';
import { compareIndexStructuredData } from '@/lib/compare/structured-data';

/**
 * The comparison index in one language: every competitor that has a page in that language, once,
 * as a card (name and one-sentence summary from its card file). Grows by itself with the registry.
 */
export function CompareIndexPage({ language }: { language: CompareLanguage }) {
  const copy = COMPARE_LABELS[language].index;
  const labels = COMPARE_LABELS[language];
  const ids = competitorsIn(language);

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd
        data={compareIndexStructuredData({
          language,
          name: copy.h1,
          description: copy.metaDescription,
          items: ids.map((id) => ({ name: competitorName(id, language), path: comparePath(id, language) })),
        })}
      />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">{copy.h1}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ids.map((id) => (
            <li key={id}>
              <Link
                href={comparePath(id, language)}
                className="block h-full rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 transition-shadow hover:ring-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
              >
                <h2 className="font-display text-lg font-bold text-primary-forest">{competitorName(id, language)}</h2>
                <p className="mt-2 text-base leading-relaxed text-muted">{competitorSummary(id, language)}</p>
                <p className="mt-4 text-sm font-semibold text-primary-forest">{labels.readComparison}</p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted">{copy.note}</p>
      </div>
    </div>
  );
}
