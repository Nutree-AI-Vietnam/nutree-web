'use client';

import Image from 'next/image';
import { PhoneMockup } from '@/components/ui/PhoneMockup';
import { cn } from '@/lib/cn';
import { HeroWeekBudget } from '@/components/sections/HeroWeekBudget';
import { HERO_SHOWCASE } from '@/lib/hero-showcase-content';
import { useLocale } from '@/lib/locale-context';
import { HERO_SCREENSHOT } from '@/lib/screenshot-assets';

// Warm off-white surface of the in-app meal cards.
const cardSurface = 'bg-[#FFFBF8] ring-1 ring-black/5';

const scanCorners = [
  'left-1 top-1 rounded-tl-md border-l-2 border-t-2',
  'right-1 top-1 rounded-tr-md border-r-2 border-t-2',
  'bottom-1 left-1 rounded-bl-md border-b-2 border-l-2',
  'bottom-1 right-1 rounded-br-md border-b-2 border-r-2',
];

/**
 * The app on a phone, with two cards in front of it: a meal photo being recognised (how logging
 * works) and the week's calorie budget absorbing a big day (what Nutree does differently). The
 * cards repeat what the screenshot and the page already say, so they are hidden from assistive
 * tech; the phone's alt text speaks for the screen.
 */
export function HeroScanShowcase() {
  const { locale, language, t } = useLocale();
  const showcase = HERO_SHOWCASE[locale];

  return (
    <div className="relative mx-auto w-full max-w-[440px] pb-16 sm:pb-10 lg:max-w-[500px]">
      {/* A plate under the phone. */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[8%] aspect-square w-[92%] -translate-x-1/2 rounded-full bg-[#DCEBE3]"
      />

      <div className="relative mx-auto w-fit">
        <PhoneMockup
          backgroundImage={HERO_SCREENSHOT[locale]}
          imageAlt={t.common.dashboardScreenshotAlt}
          imagePriority
          imageSizes="(max-width: 640px) 232px, 268px"
          className="w-[232px] sm:w-[268px]"
        />
      </div>

      <div aria-hidden="true" className="absolute left-0 top-[9%] z-20 sm:-left-4 lg:-left-10">
        <div
          className={cn(
            cardSurface,
            'hero-pop flex w-[176px] items-center gap-3 rounded-2xl p-2.5 shadow-[0_18px_44px_-18px_rgba(26,71,57,0.35)] sm:w-[224px]'
          )}
          style={{ animationDelay: '200ms' }}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-16">
            <Image src={showcase.mealImage} alt="" width={64} height={64} unoptimized className="h-full w-full object-cover" />
            <div className="hero-scan-overlay absolute inset-0 opacity-0">
              <div className="hero-scan-beam absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,rgba(41,182,161,0.45)_94%,#29B6A1_100%)]" />
              {scanCorners.map((corner) => (
                <span key={corner} className={cn('absolute h-3 w-3 border-white', corner)} />
              ))}
            </div>
          </div>
          <div className="grid min-w-0 flex-1">
            <div className="hero-scan-skeleton col-start-1 row-start-1 flex flex-col justify-center gap-2 opacity-0">
              <span className="h-2.5 w-4/5 rounded-full bg-primary-forest/10" />
              <span className="h-2.5 w-1/2 rounded-full bg-primary-forest/10" />
            </div>
            <div className="hero-scan-result col-start-1 row-start-1">
              <p className="line-clamp-2 text-balance text-sm font-semibold leading-snug text-foreground">{showcase.mealName}</p>
              <p className="mt-1 text-xs font-semibold text-primary-forest">{showcase.mealEnergy}</p>
            </div>
          </div>
        </div>
      </div>

      <HeroWeekBudget
        language={language}
        className="hero-pop absolute bottom-0 right-0 z-20 sm:-right-4 lg:-right-10 lg:bottom-[6%]"
      />
    </div>
  );
}
