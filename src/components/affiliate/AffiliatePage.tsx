import { AffiliateApplyForm } from '@/components/affiliate/AffiliateApplyForm';
import { AffiliateCommissionVisual } from '@/components/affiliate/AffiliateCommissionVisual';
import { JsonLd } from '@/components/seo/JsonLd';
import { AFFILIATE_COPY, type AffiliateLanguage, affiliateStructuredData } from '@/lib/affiliate-content';
import { SITE_CONFIG } from '@/lib/constants';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

export function AffiliatePage({ language }: { language: AffiliateLanguage }) {
  const copy = AFFILIATE_COPY[language];

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={affiliateStructuredData(language)} />
      <article className="container mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 md:pt-32">
        <header>
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
        </header>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.pitchTitle}</h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
            {copy.pitch.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.whoTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{copy.who}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
            {copy.whoList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.howTitle}</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted">
            {copy.how.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <AffiliateCommissionVisual copy={copy} />

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.appTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{copy.appBody}</p>
          <p className="mt-3 text-base">
            <a href={SITE_CONFIG.stores.appStore} className={linkClass} rel="noopener noreferrer">
              {copy.appStore}
            </a>
            {' · '}
            <a href={SITE_CONFIG.stores.googlePlay} className={linkClass} rel="noopener noreferrer">
              {copy.googlePlay}
            </a>
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{copy.faqTitle}</h2>
          <dl className="mt-4 space-y-6">
            {copy.faq.map((item) => (
              <div key={item.question}>
                <dt className="font-display text-lg font-bold text-foreground">{item.question}</dt>
                <dd className="mt-2 text-base leading-relaxed text-muted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12">
          <AffiliateApplyForm language={language} copy={copy.form} />
        </section>
      </article>
    </div>
  );
}
