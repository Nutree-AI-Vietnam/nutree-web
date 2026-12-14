import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { ABOUT_COPY, aboutStructuredData } from '@/lib/about-content';
import { CALORIE_SCANNER_PATH } from '@/lib/calorie-scanner-content';
import { calculatorPath, toolsIndexPath } from '@/lib/calculator-tools';
import { pageFamilyPath } from '@/lib/intl-page-paths';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

/**
 * Company, editorial and sourcing page. Copy comes only from records already in the repo
 * (legal entity, the shared byline, the calculator source lists). No named author is rendered.
 */
export function AboutPage({ language }: { language: 'vi' | 'en' }) {
  const copy = ABOUT_COPY[language];
  const tools = toolsIndexPath(language);
  const research = pageFamilyPath('research', language);
  const contact = pageFamilyPath('contact', language);
  const tdee = calculatorPath('tdee', language);
  const scanner = CALORIE_SCANNER_PATH[language];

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
                {language === 'vi' ? 'App scan calo' : 'AI calorie scanner'}
              </a>
              {' · '}
              <Link href={tools} className={linkClass}>
                {language === 'vi' ? 'Công cụ tính' : 'Calculators'}
              </Link>
              {' · '}
              <Link href={tdee} className={linkClass}>
                {language === 'vi' ? 'Tính TDEE' : 'TDEE calculator'}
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
                {language === 'vi' ? 'Khoa học & nguồn' : 'Science & Sources'}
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
              <Link href={contact} className={linkClass}>
                {language === 'vi' ? 'Liên hệ' : 'Contact'}
              </Link>
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
