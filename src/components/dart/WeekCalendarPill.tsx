'use client';

import { cn } from '@/lib/cn';
import { htmlLang, WEEKDAY_NAMES, type HomeLanguage } from '@/lib/intl-languages';
import { DART_SHADOWS, type DartSurfaceTheme } from './dart-tokens';

export interface WeekDayOption {
  /** 0 = Mon .. 6 = Sun */
  index: number;
  dayNumber: number;
  hasLog: boolean;
  isToday?: boolean;
}

export interface WeekCalendarPillProps {
  language: HomeLanguage;
  days: WeekDayOption[];
  selectedIndex: number;
  onSelectDay?: (index: number) => void;
  theme?: DartSurfaceTheme;
  className?: string;
}

function getWeekdayShorts(language: HomeLanguage): string[] {
  const fixed = WEEKDAY_NAMES[language];
  if (fixed) return fixed.short;
  const formatter = new Intl.DateTimeFormat(htmlLang(language), {
    weekday: 'short',
    timeZone: 'UTC',
  });
  // Cutting to three letters suits alphabets; it would split a Thai syllable, so Thai stays whole.
  const cut = language !== 'th';
  return Array.from({ length: 7 }, (_, i) => {
    const raw = formatter.format(new Date(Date.UTC(2026, 10, 30 + i))).replace(/\.$/, '');
    return cut ? raw.slice(0, 3) : raw;
  });
}

/**
 * Direct React port of lib/core/widgets/week_calendar.dart (WeekCalendarPill + WeekCalendarDay).
 * Frosted squircle pill containing 7 interactive day capsules with logged dots and sage/teal active fill.
 */
export function WeekCalendarPill({
  language,
  days,
  selectedIndex,
  onSelectDay,
  theme = 'light',
  className,
}: WeekCalendarPillProps) {
  const weekdays = getWeekdayShorts(language);
  const isDark = theme === 'dark';

  return (
    <div
      role="tablist"
      aria-label="Week calendar"
      className={cn(
        'grid grid-cols-7 gap-1 rounded-[24px] border p-1.5 transition-colors duration-300',
        isDark
          ? 'border-white/10 bg-[#142621]/95 backdrop-blur-md'
          : 'border-[#6B8F77]/15 bg-white/95 backdrop-blur-md',
        className
      )}
      style={{
        boxShadow: isDark ? DART_SHADOWS.cardDark : DART_SHADOWS.cardLight,
      }}
    >
      {days.map((day, idx) => {
        const isSelected = idx === selectedIndex;
        const isToday = Boolean(day.isToday);
        return (
          <button
            key={day.dayNumber}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectDay?.(idx)}
            className={cn(
              'relative flex flex-col items-center justify-center rounded-[18px] py-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-[0.96]',
              isSelected
                ? isDark
                  ? 'bg-[#29B6A1] text-[#0F1F1A] shadow-[0_4px_12px_rgba(41,182,161,0.35)]'
                  : 'bg-[#6B8F77] text-white shadow-[0_4px_10px_rgba(107,143,119,0.28)]'
                : isToday
                  ? isDark
                    ? 'border border-[#29B6A1]/35 bg-[#29B6A1]/15 text-[#F8F5F0]'
                    : 'border border-[#6B8F77]/35 bg-[#6B8F77]/15 text-[#2D2926]'
                  : isDark
                    ? 'border border-white/[0.06] text-[#B4BFBA] hover:bg-white/[0.06]'
                    : 'border border-[#EDE8E3] text-[#2D2926] hover:bg-[#FAF9F6]'
            )}
          >
            <span
              className={cn(
                'text-[10px] font-medium leading-tight',
                isSelected
                  ? isDark
                    ? 'text-[#0F1F1A]/85'
                    : 'text-white/90'
                  : isDark
                    ? 'text-[#A3B0AB]'
                    : 'text-[#6B655F]'
              )}
            >
              {weekdays[idx]}
            </span>
            <span className="mt-0.5 text-[13px] font-semibold leading-tight tabular-nums">
              {day.dayNumber}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'mt-0.5 h-1 w-1 rounded-full transition-opacity',
                day.hasLog && !isToday
                  ? isSelected
                    ? isDark
                      ? 'bg-[#0F1F1A]/80 opacity-100'
                      : 'bg-white/85 opacity-100'
                    : isDark
                      ? 'bg-[#29B6A1] opacity-90'
                      : 'bg-[#6B8F77] opacity-80'
                  : 'opacity-0'
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
