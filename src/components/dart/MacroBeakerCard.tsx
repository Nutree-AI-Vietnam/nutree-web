'use client';

import { PersonSimpleRun, TrendUp } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { AnimatedNumber } from './AnimatedNumber';
import { DART_UI_COPY } from './dart-copy';
import {
  DART_COLORS,
  DART_SHADOWS,
  formatDartNumber,
  type DartSurfaceTheme,
} from './dart-tokens';
import { LiquidGlassBeaker } from './LiquidGlassBeaker';

export interface MacroDaySnapshot {
  consumedCalories: number;
  baseCalories: number;
  /** Positive = extra allowance from lighter days; negative = trimmed from heavier day. */
  weeklyBalanceDelta: number;
  activityCalories: number;
  protein: { consumed: number; target: number };
  carbs: { consumed: number; target: number };
  fat: { consumed: number; target: number };
}

export interface MacroBeakerCardProps {
  snapshot: MacroDaySnapshot;
  language: HomeLanguage;
  theme?: DartSurfaceTheme;
  compact?: boolean;
  /** Optional header badge (e.g., active day label or theme pill). */
  headerSlot?: React.ReactNode;
  className?: string;
}

/**
 * Direct React port of lib/features/nutrition_tracking/presentation/widgets/macro_beaker_card/macro_beaker_card.dart.
 * Preserves the exact visual hierarchy:
 * - Card title ("Macros" / "Dinh dưỡng đa lượng")
 * - Calorie Hero row: large superellipse LiquidGlassBeaker + tabular remaining readout +
 *   CalorieAdjustmentBadge lines (weekly balance + movement)
 * - 3-beaker macro row: Remaining above, LiquidGlassBeaker in middle, Macro label below.
 */
export function MacroBeakerCard({
  snapshot,
  language,
  theme = 'light',
  compact = false,
  headerSlot,
  className,
}: MacroBeakerCardProps) {
  const copy = DART_UI_COPY[language];
  const isDark = theme === 'dark';

  const effectiveTarget = snapshot.baseCalories + snapshot.weeklyBalanceDelta + snapshot.activityCalories;
  const remainingCalories = effectiveTarget - snapshot.consumedCalories;
  const isOver = remainingCalories < 0;
  const calFill = effectiveTarget > 0 ? Math.min(1, snapshot.consumedCalories / effectiveTarget) : 0;

  const macros = [
    {
      key: 'protein',
      label: copy.protein,
      consumed: snapshot.protein.consumed,
      target: snapshot.protein.target,
      fill: DART_COLORS.protein,
      ink: isDark ? DART_COLORS.proteinInkDark : DART_COLORS.proteinInkLight,
      delay: 0.4,
    },
    {
      key: 'carbs',
      label: copy.carbs,
      consumed: snapshot.carbs.consumed,
      target: snapshot.carbs.target,
      fill: DART_COLORS.carbs,
      ink: isDark ? DART_COLORS.carbsInkDark : DART_COLORS.carbsInkLight,
      delay: 1.1,
    },
    {
      key: 'fat',
      label: copy.fat,
      consumed: snapshot.fat.consumed,
      target: snapshot.fat.target,
      fill: DART_COLORS.fat,
      ink: isDark ? DART_COLORS.fatInkDark : DART_COLORS.fatInkLight,
      delay: 1.8,
    },
  ] as const;

  const calInk = isOver
    ? isDark
      ? '#F87171'
      : DART_COLORS.error
    : isDark
      ? DART_COLORS.textPrimaryDark
      : '#334155';

  const heroBeakerSize = compact ? 74 : 88;
  const macroBeakerSize = compact ? 54 : 62;

  return (
    <div
      className={cn(
        'rounded-[24px] border transition-colors duration-300',
        compact ? 'p-4' : 'p-5 sm:p-6',
        isDark
          ? 'border-[#29B6A1]/20 bg-[#1C2B26]/95 text-[#F8F5F0]'
          : 'border-[#6B8F77]/15 bg-white text-[#2D2926]',
        className
      )}
      style={{
        boxShadow: isDark ? DART_SHADOWS.cardDark : DART_SHADOWS.cardElevatedLight,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <h3
          className={cn(
            'font-display font-semibold tracking-[-0.02em]',
            compact ? 'text-[14px]' : 'text-[16px]',
            isDark ? 'text-[#F8F5F0]' : 'text-[#2D2926]'
          )}
        >
          {copy.macrosTitle}
        </h3>
        {headerSlot}
      </div>

      {/* Calorie Hero Row */}
      <div className={cn('flex items-center gap-4 sm:gap-5', compact ? 'mt-3.5' : 'mt-5')}>
        <div className="flex flex-col items-center">
          <LiquidGlassBeaker
            percent={calFill}
            fillColor={isDark ? '#475569' : DART_COLORS.caloriesLight}
            size={heroBeakerSize}
            theme={theme}
            waveDelaySec={0}
          />
          <span
            className={cn(
              'mt-1.5 text-[11px] font-medium',
              isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]'
            )}
          >
            {copy.calories}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-1.5">
            {(isOver ? copy.overPrefix : copy.remainingPrefix) && (
              <span
                className={cn(
                  'text-[13px] font-medium',
                  isOver
                    ? isDark
                      ? 'text-[#F87171]'
                      : 'text-[#DC2626]'
                    : isDark
                      ? 'text-[#B4BFBA]'
                      : 'text-[#5C5652]'
                )}
              >
                {isOver ? copy.overPrefix : copy.remainingPrefix}
              </span>
            )}
            <span
              className={cn(
                'font-display font-bold leading-none tracking-[-0.03em] tabular-nums transition-all duration-300',
                compact ? 'text-[26px]' : 'text-[30px] sm:text-[32px]'
              )}
              style={{ color: calInk }}
            >
              <AnimatedNumber value={Math.abs(remainingCalories)} language={language} />
            </span>
            <span
              className={cn(
                'text-[13px] font-medium',
                isDark ? 'text-[#B4BFBA]' : 'text-[#5C5652]'
              )}
            >
              kcal{!isOver && copy.remainingSuffix ? ` ${copy.remainingSuffix}` : ''}
            </span>
          </div>

          {/* CalorieAdjustmentBadge lines (exact Flutter pattern: icon + tabular delta + plain label) */}
          <div className="mt-2 space-y-1">
            {snapshot.weeklyBalanceDelta !== 0 && (
              <div className="flex items-center gap-1.5 text-[12px]">
                <TrendUp
                  size={13}
                  weight="bold"
                  className={cn(
                    'shrink-0',
                    snapshot.weeklyBalanceDelta > 0
                      ? isDark
                        ? 'text-[#4FD1BE]'
                        : 'text-[#0F766E]'
                      : isDark
                        ? 'text-[#FB923C]'
                        : 'text-[#B83C0A]'
                  )}
                />
                <span
                  className={cn(
                    'font-bold tabular-nums',
                    snapshot.weeklyBalanceDelta > 0
                      ? isDark
                        ? 'text-[#4FD1BE]'
                        : 'text-[#0F766E]'
                      : isDark
                        ? 'text-[#FB923C]'
                        : 'text-[#B83C0A]'
                  )}
                >
                  {snapshot.weeklyBalanceDelta > 0 ? '+' : ''}
                  {formatDartNumber(snapshot.weeklyBalanceDelta, language)} kcal
                </span>
                <span className={cn('truncate', isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]')}>
                  {copy.weekBalance}
                </span>
              </div>
            )}

            {snapshot.activityCalories > 0 && (
              <div className="flex items-center gap-1.5 text-[12px]">
                <PersonSimpleRun
                  size={13}
                  weight="bold"
                  className={cn('shrink-0', isDark ? 'text-[#8FB79C]' : 'text-[#4F6F5A]')}
                />
                <span
                  className={cn(
                    'font-bold tabular-nums',
                    isDark ? 'text-[#8FB79C]' : 'text-[#4F6F5A]'
                  )}
                >
                  +{formatDartNumber(snapshot.activityCalories, language)} kcal
                </span>
                <span className={cn('truncate', isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]')}>
                  {copy.movement}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3-Beaker Macro Support Row */}
      <div className={cn('grid grid-cols-3 gap-2 text-center', compact ? 'mt-4' : 'mt-5')}>
        {macros.map((macro) => {
          const left = Math.max(0, macro.target - macro.consumed);
          const pct = macro.target > 0 ? Math.min(1, macro.consumed / macro.target) : 0;
          return (
            <div key={macro.key} className="flex flex-col items-center">
              <div className="mb-1.5 min-h-[2.1rem] flex flex-col justify-end leading-tight">
                {copy.remainingPrefix && (
                  <span
                    className={cn(
                      'text-[10.5px] font-semibold',
                      isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]'
                    )}
                  >
                    {copy.remainingPrefix}
                  </span>
                )}
                <span
                  className="text-[13.5px] font-bold tabular-nums"
                  style={{ color: macro.ink }}
                >
                  <AnimatedNumber value={left} language={language} />g
                  {!copy.remainingPrefix && copy.remainingSuffix ? (
                    <span
                      className={cn(
                        'ml-0.5 text-[10.5px] font-semibold',
                        isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]'
                      )}
                    >
                      {copy.remainingSuffix}
                    </span>
                  ) : null}
                </span>
              </div>

              <LiquidGlassBeaker
                percent={pct}
                fillColor={macro.fill}
                size={macroBeakerSize}
                theme={theme}
                waveDelaySec={macro.delay}
              />

              <span
                className={cn(
                  'mt-1.5 text-[11.5px] font-medium leading-tight',
                  isDark ? 'text-[#B4BFBA]' : 'text-[#5C5652]'
                )}
              >
                {macro.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
