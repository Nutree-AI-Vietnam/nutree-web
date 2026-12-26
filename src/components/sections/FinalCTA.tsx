'use client';

import { ArrowRight, Sparkle } from '@phosphor-icons/react';
import { DART_UI_COPY } from '@/components/dart/dart-copy';
import { MacroBeakerCard, type MacroDaySnapshot } from '@/components/dart/MacroBeakerCard';
import { WaveRibbonCard } from '@/components/dart/WaveRibbonCard';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { CALCULATOR_DOWNLOAD_CTA } from '@/lib/calculator-download-cta';
import { quizEntryUrl, SHOW_QUIZ_CTA } from '@/lib/constants';
import { useLocale } from '@/lib/locale-context';

const CTA_SNAPSHOT: MacroDaySnapshot = {
  consumedCalories: 1580,
  baseCalories: 2150,
  weeklyBalanceDelta: 95,
  activityCalories: 260,
  protein: { consumed: 134, target: 162 },
  carbs: { consumed: 172, target: 232 },
  fat: { consumed: 44, target: 62 },
};

interface FinalCTAProps {
  storePlacement?: string;
  /** When true, the primary action is the App Store and Google Play badges. */
  storePrimary?: boolean;
}

export function FinalCTA({ storePlacement, storePrimary = false }: FinalCTAProps) {
  const { locale, language, t } = useLocale();
  const copy = DART_UI_COPY[language];
  const downloadCta = CALCULATOR_DOWNLOAD_CTA[language];

  return (
    <section id="download" className="section-padding relative bg-[#FAF9F6]">
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="relative isolate overflow-hidden rounded-[32px] border border-[#29B6A1]/20 bg-[linear-gradient(135deg,#0F1F1A_0%,#1A4739_62%,#163B30_100%)] px-6 py-12 shadow-[0_32px_80px_-28px_rgba(15,31,26,0.55)] sm:p-10 md:p-14 lg:p-16">
          {/* Ambient botanical light pool */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(41,182,161,0.26)_0%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(163,230,53,0.12)_0%,transparent_70%)]"
          />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-energy-lime">
                <Sparkle size={15} weight="fill" />
                <span>{t.finalCta.badge}</span>
              </p>

              <h2 className="mb-4 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-white md:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
                {t.finalCta.headline}
              </h2>

              <p className="mb-8 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
                {storePrimary || !SHOW_QUIZ_CTA ? downloadCta.text : t.finalCta.subtext}
              </p>

              {storePrimary || !SHOW_QUIZ_CTA ? (
                <div>
                  <p className="mb-2.5 text-sm font-medium text-white/90">{downloadCta.button}</p>
                  <StoreBadges size="sm" className="justify-start" placement={storePlacement} />
                </div>
              ) : (
                <>
                  <a
                    href={quizEntryUrl(locale)}
                    className="group inline-flex h-14 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-8 text-base font-semibold text-primary-forest shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)] transition duration-200 hover:bg-energy-lime active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-forest motion-reduce:transition-none sm:w-auto"
                  >
                    <span>{t.finalCta.primaryCta}</span>
                    <ArrowRight
                      size={18}
                      weight="bold"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </a>

                  <div className="mt-7">
                    <p className="mb-2.5 text-xs font-medium text-white/75">{t.finalCta.orDownload}</p>
                    <StoreBadges size="sm" className="justify-start" placement={storePlacement} />
                  </div>
                </>
              )}

              <p className="mt-6 text-sm text-white/75">{t.finalCta.trustMessage}</p>
            </div>

            {/* Frameless Dark-Forest Dart Component Showcase (replaces PhoneMockup) */}
            <div className="relative space-y-3.5">
              <div className="lg:ml-6">
                <WaveRibbonCard
                  language={language}
                  progress={0.72}
                  consistencyPct={89.2}
                  targetWeightKg={62}
                  etaLabel={copy.etaDateSample}
                  theme="dark"
                  compact
                />
              </div>
              <div className="lg:mr-6">
                <MacroBeakerCard
                  snapshot={CTA_SNAPSHOT}
                  language={language}
                  theme="dark"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
