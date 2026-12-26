'use client';

import { ArrowRight, CheckCircle, GlobeHemisphereWest, Sparkle } from '@phosphor-icons/react';
import { HeroScanShowcase } from '@/components/sections/HeroScanShowcase';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { cn } from '@/lib/cn';
import { quizEntryUrl, SHOW_QUIZ_CTA } from '@/lib/constants';
import { useLocale } from '@/lib/locale-context';

export function HeroV2() {
  const { locale, t } = useLocale();

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#EAF3EE_0%,#F4F8F5_58%,#FAF9F6_100%)] pt-20 md:pt-24">
      <div className="container relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid items-center gap-12 pb-16 pt-6 md:pt-10 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">
          {/* Left: Tight editorial display copy + primary action */}
          <div className="max-w-xl lg:max-w-none">
            <h1 className="mb-3.5 flex w-fit items-center gap-2 rounded-full border border-primary-forest/15 bg-white/85 px-3.5 py-1.5 font-body text-[13px] font-semibold text-primary-forest backdrop-blur-sm">
              <Sparkle size={14} weight="fill" className="text-primary-teal" aria-hidden="true" />
              {t.hero.badge}
            </h1>
            <p className="mb-4">
              {t.hero.headlines.map((line, index) => (
                <span
                  key={line}
                  className={cn(
                    'block text-[2.55rem] font-extrabold tracking-[-0.04em] text-primary-forest sm:text-[3.25rem] md:text-[3.75rem] lg:text-[4rem] xl:text-[4.65rem]',
                    locale === 'vi' ? 'leading-[1.08]' : 'leading-[0.94]'
                  )}
                >
                  <span className="hero-line-mask">
                    <span className="hero-line" style={{ animationDelay: `${100 + index * 100}ms` }}>
                      {line}
                    </span>
                  </span>{' '}
                </span>
              ))}
              {t.hero.tagline && (
                <span
                  className="hero-fade-up mt-2.5 block text-xl font-bold tracking-[-0.02em] text-primary-emerald md:text-2xl"
                  style={{ animationDelay: '440ms' }}
                >
                  {t.hero.tagline}
                </span>
              )}
            </p>

            {/* LCP text element: paints on first frame without opacity delay */}
            <p className="mb-6 max-w-[33rem] text-base leading-relaxed text-[#3F4A45] sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Primary CTA: quiz funnel (hidden while SHOW_QUIZ_CTA is false) */}
            {SHOW_QUIZ_CTA && (
              <div className="hero-fade-up" style={{ animationDelay: '500ms' }}>
                <a
                  href={quizEntryUrl(locale)}
                  className="cta-primary group inline-flex h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-primary-forest px-8 text-base font-semibold text-white shadow-[0_18px_38px_-14px_rgba(26,71,57,0.6)] transition duration-200 hover:bg-primary-emerald hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none sm:w-auto"
                >
                  <Sparkle size={18} weight="fill" className="text-energy-lime" />
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight
                    size={18}
                    weight="bold"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </a>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5C5652]">
                  {t.hero.primaryCtaHint}
                </p>
              </div>
            )}

            {/* Direct-install store route */}
            <div className={SHOW_QUIZ_CTA ? 'hero-fade-up mt-5' : 'hero-fade-up mt-2'} style={{ animationDelay: '540ms' }}>
              {SHOW_QUIZ_CTA && (
                <p className="mb-2 text-xs font-medium text-[#6B655F]">{t.hero.orDownload}</p>
              )}
              <StoreBadges size={SHOW_QUIZ_CTA ? 'sm' : 'md'} className="justify-start" placement="home_hero" />
            </div>

            {/* Quiet product scope anchors */}
            <ul
              className="hero-fade-up mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#4F5A54]"
              style={{ animationDelay: '660ms' }}
            >
              <li className="flex items-center gap-2">
                <CheckCircle size={18} weight="duotone" className="text-primary-teal" />
                <span>{t.hero.trustBadges.personalizedPlan}</span>
              </li>
              <li className="flex items-center gap-2">
                <GlobeHemisphereWest size={18} weight="duotone" className="text-primary-teal" />
                <span>{t.hero.trustBadges.languages}</span>
              </li>
            </ul>
          </div>

          {/* Right: Frameless Interactive Dart Component Composition */}
          <div className="relative w-full">
            <HeroScanShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
