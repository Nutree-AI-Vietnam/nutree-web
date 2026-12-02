'use client';

import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { htmlLang } from '@/lib/intl-languages';

/**
 * The idea Nutree is built on, shown as one week: a big Wednesday dinner goes over that day's
 * target, and the extra is taken from the days still ahead instead of starting over. Illustrative
 * shares of the daily target, not user data. Decorative: the comparison section says the same in text.
 */
const PLAN = 100;
const OVER = 34;
// The four days after Wednesday each give up a quarter of the extra.
const LATER = PLAN - OVER / 4;
const MAX = PLAN + OVER;
const BIG_DAY = 2;

const COPY: Record<HomeLanguage, { title: string; caption: string }> = {
  vi: { title: 'Ngân sách calo tuần', caption: 'Bữa tối thứ Tư vượt mức? Phần dư được chia cho các ngày còn lại.' },
  en: { title: 'Weekly calorie budget', caption: 'Big dinner on Wednesday? The extra is spread over the days left.' },
  es: { title: 'Presupuesto semanal de calorías', caption: '¿Cena grande el miércoles? El exceso se reparte entre los días que quedan.' },
  fr: { title: 'Budget calorique de la semaine', caption: 'Gros dîner mercredi ? L’excédent est réparti sur les jours restants.' },
  de: { title: 'Kalorienbudget der Woche', caption: 'Großes Abendessen am Mittwoch? Das Plus verteilt sich auf die übrigen Tage.' },
  ja: { title: '1週間のカロリー予算', caption: '水曜に食べすぎても、超えた分は残りの日に配分されます。' },
  zh: { title: '每周卡路里预算', caption: '周三吃多了？超出的部分会分摊到剩下的几天。' },
};

/** Monday to Sunday in the page's language, from a known Monday (2026-11-30). */
function weekdayLabels(language: HomeLanguage): string[] {
  const format = new Intl.DateTimeFormat(htmlLang(language), { weekday: 'narrow', timeZone: 'UTC' });
  return Array.from({ length: 7 }, (_, day) => format.format(new Date(Date.UTC(2026, 10, 30 + day))));
}

const toHeight = (value: number) => `${(value / MAX) * 100}%`;

export function HeroWeekBudget({ language, className }: { language: HomeLanguage; className?: string }) {
  const copy = COPY[language];
  const days = weekdayLabels(language);

  return (
    <div
      aria-hidden="true"
      lang={htmlLang(language)}
      className={cn('w-[248px] rounded-[22px] bg-white p-4 shadow-[0_24px_60px_-20px_rgba(26,71,57,0.35)] ring-1 ring-primary-forest/10', className)}
    >
      <p className="text-[13px] font-semibold text-foreground">{copy.title}</p>

      <div className="relative mt-3 h-[88px]">
        {/* The daily target the week was planned around. */}
        <div
          className="absolute inset-x-0 border-t border-dashed border-primary-forest/35"
          style={{ bottom: toHeight(PLAN) }}
        />
        <div className="absolute inset-0 grid grid-cols-7 items-end gap-1.5">
          {days.map((day, index) => {
            const past = index < BIG_DAY;
            const big = index === BIG_DAY;
            return (
              <div key={day + index} className="flex h-full flex-col justify-end">
                {big && (
                  <div
                    className="week-over w-full rounded-t-md bg-[#FD9067]"
                    style={{ height: toHeight(OVER) }}
                  />
                )}
                <div
                  className={cn(
                    'w-full',
                    big ? 'rounded-b-md' : 'rounded-md',
                    past || big ? 'bg-primary-teal' : 'week-later bg-primary-teal/25'
                  )}
                  style={{ height: toHeight(past || big ? PLAN : LATER) }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-1.5 grid grid-cols-7 gap-1.5 text-center text-[11px] font-medium text-muted">
        {days.map((day, index) => (
          <span key={day + index} className={index === BIG_DAY ? 'font-semibold text-foreground' : undefined}>
            {day}
          </span>
        ))}
      </div>

      <p className="mt-3 text-[12px] leading-snug text-muted">{copy.caption}</p>
    </div>
  );
}
