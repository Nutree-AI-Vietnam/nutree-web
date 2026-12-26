import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { ABOUT_COPY, type AboutLanguage, aboutStructuredData } from '@/lib/about-content';
import { CALORIE_SCANNER_PATH } from '@/lib/calorie-scanner-content';
import { calculatorPath, toolsIndexPath } from '@/lib/calculator-tools';
import { EDITORIAL_LINK_LABEL, EDITORIAL_PATH } from '@/lib/editorial-paths';
import { pageFamilyPath } from '@/lib/intl-page-paths';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

const ABOUT_UI: Record<
  AboutLanguage,
  { scanner: string; tools: string; tdee: string; research: string; contact: string }
> = {
  vi: {
    scanner: 'App scan calo',
    tools: 'Công cụ tính',
    tdee: 'Tính TDEE',
    research: 'Khoa học & nguồn',
    contact: 'Liên hệ',
  },
  en: {
    scanner: 'AI calorie scanner',
    tools: 'Calculators',
    tdee: 'TDEE calculator',
    research: 'Science & Sources',
    contact: 'Contact',
  },
  es: {
    scanner: 'Escáner de calorías con IA',
    tools: 'Calculadoras',
    tdee: 'Calculadora TDEE',
    research: 'Ciencia y fuentes',
    contact: 'Contáctanos',
  },
};

/**
 * Company, editorial and sourcing page. Copy comes only from records already in the repo
 * (legal entity, the shared byline, the calculator source lists). No named author is rendered.
 */
export function AboutPage({ language }: { language: AboutLanguage }) {
  const copy = ABOUT_COPY[language];
  const ui = ABOUT_UI[language];
  const tools = toolsIndexPath(language);
  const research = pageFamilyPath('research', language);
  const contact = pageFamilyPath('contact', language);
  const tdee = calculatorPath('tdee', language);
  const scanner = CALORIE_SCANNER_PATH[language];
  const editorial = EDITORIAL_PATH[language];

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={aboutStructuredData(language)} />
      <article className="container mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 md:pt-32">
        <header>
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.companyTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.company.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.productTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.product.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <a href={scanner} className={linkClass}>
                {ui.scanner}
              </a>
              {' · '}
              <Link href={tools} className={linkClass}>
                {ui.tools}
              </Link>
              {' · '}
              <Link href={tdee} className={linkClass}>
                {ui.tdee}
              </Link>
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.calculatorsTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.calculators.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link href={research} className={linkClass}>
                {ui.research}
              </Link>
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.editorialTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.editorial.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{copy.authorGap}</p>
            <p>
              <Link href={editorial} className={linkClass}>
                {EDITORIAL_LINK_LABEL[language]}
              </Link>
              {' · '}
              <Link href={research} className={linkClass}>
                {ui.research}
              </Link>
              {' · '}
              <Link href={contact} className={linkClass}>
                {ui.contact}
              </Link>
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
