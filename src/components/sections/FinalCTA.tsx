'use client';

import { PhoneMockup } from '@/components/ui/PhoneMockup';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { quizEntryUrl } from '@/lib/constants';
import { useLocale } from '@/lib/locale-context';
import { CTA_SCREENSHOT } from '@/lib/screenshot-assets';

export function FinalCTA() {
  const { locale, t } = useLocale();

  return (
    <section id="download" className="section-padding relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary-forest px-5 py-12 sm:p-10 md:p-16">
          <div className="relative z-10 flex flex-col gap-12 lg:flex-row lg:items-center">
            <div className="flex-1">
              <p className="section-eyebrow text-energy-lime">{t.finalCta.badge}</p>

              <h2 className="mb-4 text-balance font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                {t.finalCta.headline}
              </h2>

              <p className="mb-8 max-w-lg text-lg text-white/85">
                {t.finalCta.subtext}
              </p>

              {/* Same funnel as the hero: the quiz leads, the stores follow as the direct route. */}
              <a
                href={quizEntryUrl(locale)}
                className="group inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 text-base font-semibold text-primary-forest shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)] transition duration-300 hover:bg-energy-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-forest motion-reduce:transition-none sm:w-auto"
              >
                {t.finalCta.primaryCta}
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>

              <div className="mt-7">
                <p className="mb-3 text-sm text-white/85">{t.finalCta.orDownload}</p>
                <StoreBadges size="sm" className="justify-start" />
              </div>

              <p className="mt-6 text-sm text-white/85">{t.finalCta.trustMessage}</p>
            </div>

            <div className="relative hidden flex-shrink-0 lg:block">
              <PhoneMockup backgroundImage={CTA_SCREENSHOT} imageAlt={t.common.ctaScreenshotAlt} imageSizes="300px" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
