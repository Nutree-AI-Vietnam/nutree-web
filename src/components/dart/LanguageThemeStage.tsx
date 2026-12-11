'use client';

import { useState } from 'react';
import { Moon, Sun } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { DART_UI_COPY } from './dart-copy';
import type { DartSurfaceTheme } from './dart-tokens';
import { MacroBeakerCard, type MacroDaySnapshot } from './MacroBeakerCard';
import { WeekCalendarPill, type WeekDayOption } from './WeekCalendarPill';

const LANG_OPTIONS: Array<{ code: HomeLanguage; short: string; native: string }> = [
  { code: 'vi', short: 'VI', native: 'Tiếng Việt' },
  { code: 'en', short: 'EN', native: 'English' },
  { code: 'es', short: 'ES', native: 'Español' },
  { code: 'fr', short: 'FR', native: 'Français' },
  { code: 'de', short: 'DE', native: 'Deutsch' },
  { code: 'ja', short: 'JA', native: '日本語' },
  { code: 'zh', short: 'ZH', native: '中文' },
  { code: 'zh-tw', short: '繁', native: '繁體中文' },
  { code: 'ko', short: 'KO', native: '한국어' },
  { code: 'th', short: 'TH', native: 'ภาษาไทย' },
  { code: 'id', short: 'ID', native: 'Bahasa Indonesia' },
  { code: 'ms', short: 'MS', native: 'Bahasa Melayu' },
  { code: 'ru', short: 'RU', native: 'Русский' },
  { code: 'km', short: 'KM', native: 'ខ្មែរ' },
  { code: 'my', short: 'MY', native: 'မြန်မာ' },
  { code: 'ar', short: 'AR', native: 'العربية' },
];

const SAMPLE_DAYS: WeekDayOption[] = [
  { index: 0, dayNumber: 30, hasLog: true },
  { index: 1, dayNumber: 1, hasLog: true },
  { index: 2, dayNumber: 2, hasLog: true },
  { index: 3, dayNumber: 3, hasLog: true, isToday: true },
  { index: 4, dayNumber: 4, hasLog: false },
  { index: 5, dayNumber: 5, hasLog: false },
  { index: 6, dayNumber: 6, hasLog: false },
];

const SAMPLE_SNAPSHOT: MacroDaySnapshot = {
  consumedCalories: 1245,
  baseCalories: 2150,
  weeklyBalanceDelta: 110,
  activityCalories: 220,
  protein: { consumed: 108, target: 162 },
  carbs: { consumed: 132, target: 235 },
  fat: { consumed: 38, target: 64 },
};

/**
 * Interactive language (every app language) + Light (Sakara) / Dark (Forest) live theme switcher
 * rendering actual Dart-ported WeekCalendarPill + MacroBeakerCard components.
 */
export function LanguageThemeStage({
  initialLanguage,
  className,
}: {
  initialLanguage: HomeLanguage;
  className?: string;
}) {
  const [previewLang, setPreviewLang] = useState<HomeLanguage>(initialLanguage);
  const [surfaceTheme, setSurfaceTheme] = useState<DartSurfaceTheme>('dark');
  const [selectedDay, setSelectedDay] = useState(3);

  const copy = DART_UI_COPY[previewLang];
  const isDark = surfaceTheme === 'dark';

  return (
    <div className={cn('space-y-3.5', className)}>
      {/* Interactive Language + Theme Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Preview language"
          className="flex flex-wrap items-center gap-1"
        >
          {LANG_OPTIONS.map((opt) => {
            const active = opt.code === previewLang;
            return (
              <button
                key={opt.code}
                type="button"
                role="tab"
                aria-selected={active}
                title={opt.native}
                onClick={() => setPreviewLang(opt.code)}
                className={cn(
                  'h-8 rounded-full px-2.5 text-[11.5px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-95',
                  active
                    ? 'bg-[#1A4739] text-white shadow-sm'
                    : 'border border-[#6B8F77]/20 bg-white text-[#5C5652] hover:border-[#1A4739]/40 hover:text-[#1A4739]'
                )}
              >
                {opt.short}
              </button>
            );
          })}
        </div>

        {/* Sakara Light vs Forest Dark segmented pill */}
        <div
          role="radiogroup"
          aria-label="App theme preview"
          className="inline-flex items-center rounded-full border border-[#6B8F77]/20 bg-white p-0.5"
        >
          <button
            type="button"
            role="radio"
            aria-checked={!isDark}
            onClick={() => setSurfaceTheme('light')}
            className={cn(
              'inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold transition-colors',
              !isDark ? 'bg-[#6B8F77] text-white' : 'text-[#5C5652] hover:text-[#2D2926]'
            )}
          >
            <Sun size={13} weight="bold" />
            <span>{copy.themeLight}</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={isDark}
            onClick={() => setSurfaceTheme('dark')}
            className={cn(
              'inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold transition-colors',
              isDark ? 'bg-[#0F1F1A] text-[#8FD3B8]' : 'text-[#5C5652] hover:text-[#2D2926]'
            )}
          >
            <Moon size={13} weight="bold" />
            <span>{copy.themeDark}</span>
          </button>
        </div>
      </div>

      {/* Live App Surface (morphs seamlessly between Sakara Parchment & Forest Dark) */}
      <div
        className={cn(
          'space-y-3 rounded-[28px] border p-4 transition-colors duration-300',
          isDark
            ? 'border-[#29B6A1]/25 bg-[#0F1F1A]'
            : 'border-[#D8D3CE]/70 bg-[#FAF9F6]'
        )}
      >
        <WeekCalendarPill
          language={previewLang}
          days={SAMPLE_DAYS}
          selectedIndex={selectedDay}
          onSelectDay={setSelectedDay}
          theme={surfaceTheme}
        />

        <MacroBeakerCard
          snapshot={{
            ...SAMPLE_SNAPSHOT,
            consumedCalories: selectedDay === 2 ? 1890 : selectedDay === 3 ? 1245 : 1560,
            weeklyBalanceDelta: selectedDay === 2 ? 0 : selectedDay === 3 ? -85 : 110,
          }}
          language={previewLang}
          theme={surfaceTheme}
          compact
          headerSlot={
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                isDark ? 'bg-white/10 text-[#8FD3B8]' : 'bg-[#6B8F77]/15 text-[#4F6F5A]'
              )}
            >
              {LANG_OPTIONS.find((l) => l.code === previewLang)?.native}
            </span>
          }
        />
      </div>
    </div>
  );
}
