'use client';

import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { htmlLang, WEEKDAY_NAMES } from '@/lib/intl-languages';
import { DART_COLORS, DART_SHADOWS } from '@/components/dart/dart-tokens';
import { heroWeek as zhTwHeroWeek } from '@/lib/locales/zh-tw/hero-week';
import { heroWeek as koHeroWeek } from '@/lib/locales/ko/hero-week';
import { heroWeek as thHeroWeek } from '@/lib/locales/th/hero-week';
import { heroWeek as idHeroWeek } from '@/lib/locales/id/hero-week';
import { heroWeek as msHeroWeek } from '@/lib/locales/ms/hero-week';
import { heroWeek as ruHeroWeek } from '@/lib/locales/ru/hero-week';
import { heroWeek as kmHeroWeek } from '@/lib/locales/km/hero-week';
import { heroWeek as myHeroWeek } from '@/lib/locales/my/hero-week';
import { heroWeek as arHeroWeek } from '@/lib/locales/ar/hero-week';

/**
 * The idea Nutree is built on, shown as one week: a big Wednesday dinner goes over that day's
 * target, and the extra is spread across the days still ahead instead of starting over.
 * Styled to match Flutter's TrendsDailyBars + Sakara card elevation.
 */
const PLAN = 100;
const OVER = 34;
const LATER = PLAN - OVER / 4;
const MAX = PLAN + OVER;
const BIG_DAY = 2;

export const HERO_WEEK_COPY: Record<HomeLanguage, { title: string; caption: string; overTag: string }> = {
  vi: {
    title: 'Ngân sách calo tuần',
    caption: 'Bữa tối thứ Tư vượt mức? Phần dư được chia đều cho các ngày còn lại.',
    overTag: '+340 kcal',
  },
  en: {
    title: 'Weekly calorie budget',
    caption: 'Big dinner on Wednesday? The extra spreads across the days left.',
    overTag: '+340 kcal',
  },
  es: {
    title: 'Presupuesto semanal de calorías',
    caption: '¿Cena grande el miércoles? El exceso se reparte entre los días que quedan.',
    overTag: '+340 kcal',
  },
  fr: {
    title: 'Budget calorique de la semaine',
    caption: 'Gros dîner mercredi ? L’excédent est réparti sur les jours restants.',
    overTag: '+340 kcal',
  },
  de: {
    title: 'Kalorienbudget der Woche',
    caption: 'Großes Abendessen am Mittwoch? Das Plus verteilt sich auf die übrigen Tage.',
    overTag: '+340 kcal',
  },
  ja: {
    title: '1週間のカロリー予算',
    caption: '水曜に食べすぎても、超えた分は残りの日に配分されます。',
    overTag: '+340 kcal',
  },
  zh: {
    title: '每周卡路里预算',
    caption: '周三吃多了？超出的部分会分摊到剩下的几天。',
    overTag: '+340 kcal',
  },
  'zh-tw': zhTwHeroWeek,
  ko: koHeroWeek,
  th: thHeroWeek,
  id: idHeroWeek,
  ms: msHeroWeek,
  ru: ruHeroWeek,
  km: kmHeroWeek,
  my: myHeroWeek,
  ar: arHeroWeek,
};

function weekdayLabels(language: HomeLanguage): string[] {
  const fixed = WEEKDAY_NAMES[language];
  if (fixed) return fixed.narrow;
  const format = new Intl.DateTimeFormat(htmlLang(language), {
    weekday: 'narrow',
    timeZone: 'UTC',
  });
  return Array.from({ length: 7 }, (_, day) =>
    format.format(new Date(Date.UTC(2026, 10, 30 + day)))
  );
}

const toHeight = (value: number) => `${(value / MAX) * 100}%`;

export function HeroWeekBudget({
  language,
  activeDayIndex,
  onSelectDay,
  className,
}: {
  language: HomeLanguage;
  activeDayIndex?: number;
  onSelectDay?: (index: number) => void;
  className?: string;
}) {
  const copy = HERO_WEEK_COPY[language];
  const days = weekdayLabels(language);

  return (
    <div
      lang={htmlLang(language)}
      className={cn(
        'w-[264px] rounded-[22px] border border-[#6B8F77]/15 bg-white p-4',
        className
      )}
      style={{ boxShadow: DART_SHADOWS.cardElevatedLight }}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="truncate font-display text-[12.5px] font-semibold text-[#2D2926]">{copy.title}</p>
        <span
          className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-bold tabular-nums"
          style={{ backgroundColor: 'rgba(255,107,53,0.12)', color: DART_COLORS.proteinInkLight }}
        >
          {copy.overTag}
        </span>
      </div>

      <div className="relative mt-3 h-[76px]">
        {/* Dashed daily baseline (TrendsDailyBars _DashPainter) */}
        <div
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[#2D2926]/30"
          style={{ bottom: toHeight(PLAN) }}
        />
        <div className="absolute inset-0 grid grid-cols-7 items-end gap-1.5">
          {days.map((day, index) => {
            const past = index < BIG_DAY;
            const big = index === BIG_DAY;
            const selected = activeDayIndex === index;
            const Wrapper = onSelectDay ? 'button' : 'div';
            return (
              <Wrapper
                key={day + index}
                {...(onSelectDay
                  ? {
                      type: 'button' as const,
                      onClick: () => onSelectDay(index),
                      'aria-label': day,
                    }
                  : {})}
                className={cn(
                  'group flex h-full flex-col justify-end rounded-md transition-opacity',
                  onSelectDay && 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal',
                  activeDayIndex != null && !selected && 'opacity-75 hover:opacity-100'
                )}
              >
                {big && (
                  <div
                    className="week-over w-full rounded-t-[6px]"
                    style={{ height: toHeight(OVER), backgroundColor: DART_COLORS.protein }}
                  />
                )}
                <div
                  className={cn(
                    'w-full transition-colors duration-200',
                    big ? 'rounded-b-[6px]' : 'rounded-[6px]',
                    past || big
                      ? 'bg-[#29B6A1]'
                      : selected
                        ? 'week-later bg-[#6B8F77]'
                        : 'week-later bg-[#29B6A1]/30'
                  )}
                  style={{ height: toHeight(past || big ? PLAN : LATER) }}
                />
              </Wrapper>
            );
          })}
        </div>
      </div>

      <div className="mt-1.5 grid grid-cols-7 gap-1.5 text-center text-[11px] font-medium text-[#6B655F]">
        {days.map((day, index) => (
          <span
            key={day + index}
            className={cn(
              index === activeDayIndex || (activeDayIndex == null && index === BIG_DAY)
                ? 'font-bold text-[#1A4739]'
                : undefined
            )}
          >
            {day}
          </span>
        ))}
      </div>

      <p className="mt-2.5 text-[11.5px] leading-snug text-[#5C5652]">{copy.caption}</p>
    </div>
  );
}
