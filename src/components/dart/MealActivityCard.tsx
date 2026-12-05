'use client';

import Image from 'next/image';
import { Check, Plus } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { DART_UI_COPY } from './dart-copy';
import {
  DART_COLORS,
  DART_SHADOWS,
  formatDartNumber,
  type DartSurfaceTheme,
} from './dart-tokens';

export interface MealActivityCardProps {
  title: string;
  time: string;
  imageSrc: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  language: HomeLanguage;
  theme?: DartSurfaceTheme;
  /** Play the signature AI scan laser shimmer over the thumbnail on mount. */
  animateScan?: boolean;
  /** Optional interactive toggle so visitors can log/unlog this meal right into the hero beakers. */
  logged?: boolean;
  onToggleLog?: () => void;
  className?: string;
}

const scanCorners = [
  'left-1 top-1 rounded-tl-[4px] border-l-[1.5px] border-t-[1.5px]',
  'right-1 top-1 rounded-tr-[4px] border-r-[1.5px] border-t-[1.5px]',
  'bottom-1 left-1 rounded-bl-[4px] border-b-[1.5px] border-l-[1.5px]',
  'bottom-1 right-1 rounded-br-[4px] border-b-[1.5px] border-r-[1.5px]',
];

/**
 * Direct React port of lib/features/daily_activities/presentation/widgets/cards/meal_activity_card.dart
 * including CompactNutritionChip macro pills (tabular figures, high-contrast semantic macro inks).
 */
export function MealActivityCard({
  title,
  time,
  imageSrc,
  calories,
  protein,
  carbs,
  fat,
  language,
  theme = 'light',
  animateScan = false,
  logged,
  onToggleLog,
  className,
}: MealActivityCardProps) {
  const copy = DART_UI_COPY[language];
  const isDark = theme === 'dark';

  const chips = [
    {
      key: 'kcal',
      value: `${formatDartNumber(calories, language)} kcal`,
      color: isDark ? '#CBD5E1' : '#475569',
      bg: isDark ? 'rgba(203, 213, 225, 0.14)' : 'rgba(92, 86, 82, 0.09)',
    },
    {
      key: 'p',
      value: `${formatDartNumber(protein, language)}g`,
      color: isDark ? DART_COLORS.proteinInkDark : DART_COLORS.proteinInkLight,
      bg: isDark ? 'rgba(255, 107, 53, 0.18)' : 'rgba(255, 107, 53, 0.11)',
    },
    {
      key: 'c',
      value: `${formatDartNumber(carbs, language)}g`,
      color: isDark ? DART_COLORS.carbsInkDark : DART_COLORS.carbsInkLight,
      bg: isDark ? 'rgba(41, 182, 161, 0.18)' : 'rgba(41, 182, 161, 0.12)',
    },
    {
      key: 'f',
      value: `${formatDartNumber(fat, language)}g`,
      color: isDark ? DART_COLORS.fatInkDark : '#875800',
      bg: isDark ? 'rgba(255, 170, 0, 0.18)' : 'rgba(255, 170, 0, 0.13)',
    },
  ];

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-[22px] border p-2.5 pr-3 backdrop-blur-md transition-all duration-300',
        isDark
          ? 'border-[#29B6A1]/20 bg-[#1C2B26]/95 text-[#F8F5F0]'
          : 'border-[#2D8B70]/15 bg-white/95 text-[#2D2926]',
        className
      )}
      style={{
        boxShadow: isDark ? DART_SHADOWS.cardDark : DART_SHADOWS.cardElevatedLight,
      }}
    >
      {/* Meal Photo Thumbnail */}
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[14px] ring-1 ring-black/[0.06] sm:h-16 sm:w-16">
        <Image
          src={imageSrc}
          alt={title}
          width={96}
          height={96}
          unoptimized
          className="h-full w-full object-cover"
        />
        {animateScan && (
          <div aria-hidden="true" className="hero-scan-overlay absolute inset-0 opacity-0">
            <div className="hero-scan-beam absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(41,182,161,0.48)_93%,#29B6A1_100%)]" />
            {scanCorners.map((corner) => (
              <span key={corner} className={cn('absolute h-2.5 w-2.5 border-white', corner)} />
            ))}
          </div>
        )}
      </div>

      {/* Info + CompactNutritionChips */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              'truncate font-display text-[13.5px] font-semibold tracking-[-0.02em]',
              isDark ? 'text-[#F8F5F0]' : 'text-[#2D2926]'
            )}
          >
            {title}
          </p>
          <span
            className={cn(
              'shrink-0 text-[11px] font-medium tabular-nums',
              isDark ? 'text-[#A3B0AB]' : 'text-[#6B655F]'
            )}
          >
            {time}
          </span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-1">
          {chips.map((chip) => (
            <span
              key={chip.key}
              className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold leading-none tabular-nums"
              style={{ color: chip.color, backgroundColor: chip.bg }}
            >
              {chip.value}
            </span>
          ))}
        </div>
      </div>

      {onToggleLog && (
        <button
          type="button"
          onClick={onToggleLog}
          aria-pressed={logged}
          aria-label={logged ? copy.loggedBadge : copy.logMealBtn}
          className={cn(
            'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-95',
            logged
              ? 'bg-[#1A4739] text-white'
              : 'border border-[#1A4739]/20 bg-[#FAF9F6] text-[#1A4739] hover:bg-[#1A4739] hover:text-white'
          )}
        >
          {logged ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
        </button>
      )}
    </div>
  );
}
