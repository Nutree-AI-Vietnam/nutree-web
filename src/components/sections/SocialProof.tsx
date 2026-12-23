'use client';

import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { SITE_CONFIG, STORE_RATING } from '@/lib/constants';
import { useLocale } from '@/lib/locale-context';
import { appStoreRatingCaption } from '@/lib/store-rating-label';

function Laurel({ side }: { side: 'left' | 'right' }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-16 w-8 flex-none bg-contain bg-center bg-no-repeat sm:h-20 sm:w-10 ${
        side === 'left'
          ? "bg-[url('/awards/laurel-left.svg')]"
          : "bg-[url('/awards/laurel-right.svg')]"
      }`}
    />
  );
}

function Stars() {
  return (
    <span aria-hidden="true" className="mt-0.5 flex gap-0.5 text-[#f5a623]">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor">
          <path d="M6 1.2 7.3 4.4l3.4.3-2.6 2.2.8 3.3L6 8.6 3.1 10.2l.8-3.3L1.3 4.7l3.4-.3L6 1.2Z" />
        </svg>
      ))}
    </span>
  );
}

function Award({
  children,
  className,
  contentClassName,
}: {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <div className={`flex items-end justify-center gap-1.5 ${className ?? ''}`}>
      <Laurel side="left" />
      <span
        className={`flex flex-none flex-col items-center text-center ${contentClassName ?? 'w-[8.75rem] sm:w-[9.5rem]'}`}
      >
        {children}
      </span>
      <Laurel side="right" />
    </div>
  );
}

export function SocialProof() {
  const { ref, isInView } = useInView({ threshold: 0.3 });
  const { t, language } = useLocale();

  return (
    <section ref={ref} data-inview={isInView} className="relative z-10 bg-[#FAF9F6] py-8 md:py-12">
      <div className="container mx-auto max-w-[1380px] px-4">
        <div className="reveal mx-auto flex max-w-[980px] flex-wrap items-end justify-center gap-x-5 gap-y-8 md:flex-nowrap md:gap-x-10">
          <Award contentClassName="w-[9.75rem] sm:w-[11rem]">
            <span className="flex h-8 items-end justify-center">
              <span
                aria-hidden="true"
                className="block h-7 w-7 bg-[url('/awards/app-store.svg')] bg-contain bg-center bg-no-repeat"
              />
            </span>
            <span className="mt-2 text-balance text-[13px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#121212] md:text-[15px]">
              {t.socialProof.essential}
            </span>
            <span className="mt-1 text-[11px] leading-[1.25] text-[#6b6b6b] md:text-[12px]">
              {t.socialProof.appStore}
            </span>
          </Award>

          <Award className="order-first w-full md:order-none md:w-auto">
            <a
              href={SITE_CONFIG.stores.appStore}
              data-cta-placement="home_social"
              className="flex flex-col items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
            >
              <span className="flex h-8 flex-col items-center justify-end">
                <span className="font-display text-[21px] font-semibold leading-none tracking-[-0.02em] text-[#121212]">
                  {STORE_RATING.value}
                </span>
                <Stars />
              </span>
              <span className="mt-2 text-balance text-[13px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#121212] md:text-[15px]">
                {t.socialProof.ratingLabel}
              </span>
              <span className="mt-1 text-[11px] leading-[1.25] text-[#6b6b6b] underline decoration-[#6b6b6b]/40 underline-offset-2 md:text-[12px]">
                {appStoreRatingCaption(language)}
              </span>
            </a>
          </Award>

          <Award contentClassName="w-[9.75rem] sm:w-[11rem]">
            <span className="flex h-8 items-end justify-center">
              <span
                aria-hidden="true"
                className="block h-7 w-7 bg-[url('/awards/google-play.svg')] bg-contain bg-center bg-no-repeat"
              />
            </span>
            <span className="mt-2 text-balance text-[13px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#121212] md:text-[15px]">
              {t.socialProof.essential}
            </span>
            <span className="mt-1 text-[11px] leading-[1.25] text-[#6b6b6b] md:text-[12px]">
              {t.socialProof.playStore}
            </span>
          </Award>
        </div>
      </div>
    </section>
  );
}
