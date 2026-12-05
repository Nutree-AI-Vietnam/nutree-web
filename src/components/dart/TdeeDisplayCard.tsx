'use client';

import { useState } from 'react';
import { Flame, Scales, TrendDown, TrendUp } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { AnimatedNumber } from './AnimatedNumber';
import { DART_UI_COPY } from './dart-copy';
import { DART_COLORS, DART_SHADOWS } from './dart-tokens';

type FitnessGoalKey = 'cut' | 'recomp' | 'bulk';

interface GoalPreset {
  key: FitnessGoalKey;
  proteinG: number;
  carbsG: number;
  fatG: number;
  proteinPerKg: string;
  deltaNote: string;
  accent: string;
}

// Calories always computed from P×4 + C×4 + F×9, matching myPlanCaloriesFromMacros in Dart.
const GOAL_PRESETS: Record<FitnessGoalKey, GoalPreset> = {
  cut: {
    key: 'cut',
    proteinG: 162,
    carbsG: 185,
    fatG: 54,
    proteinPerKg: '2.2 g/kg',
    deltaNote: '-380 kcal',
    accent: DART_COLORS.cutRoseGold,
  },
  recomp: {
    key: 'recomp',
    proteinG: 165,
    carbsG: 245,
    fatG: 66,
    proteinPerKg: '2.2 g/kg',
    deltaNote: 'TDEE',
    accent: DART_COLORS.recompSage,
  },
  bulk: {
    key: 'bulk',
    proteinG: 158,
    carbsG: 328,
    fatG: 76,
    proteinPerKg: '2.1 g/kg',
    deltaNote: '+280 kcal',
    accent: DART_COLORS.bulkChampagne,
  },
};

/**
 * Direct React port of:
 * - lib/features/my_plan/presentation/widgets/tdee_display_card.dart
 * - lib/features/my_plan/presentation/widgets/my_plan_macro_split.dart
 * - lib/features/my_plan/presentation/widgets/my_plan_weekly_target_group.dart
 */
export function TdeeDisplayCard({
  language,
  className,
}: {
  language: HomeLanguage;
  className?: string;
}) {
  const [goal, setGoal] = useState<FitnessGoalKey>('recomp');
  const [autoWeeklyTarget, setAutoWeeklyTarget] = useState(true);
  const [weeklyBalance, setWeeklyBalance] = useState(true);
  const copy = DART_UI_COPY[language];

  const preset = GOAL_PRESETS[goal];
  const proteinKcal = preset.proteinG * 4;
  const carbsKcal = preset.carbsG * 4;
  const fatKcal = preset.fatG * 9;
  const totalCalories = proteinKcal + carbsKcal + fatKcal;

  const shares = {
    protein: Math.round((proteinKcal / totalCalories) * 100),
    carbs: Math.round((carbsKcal / totalCalories) * 100),
    fat: 100 - Math.round((proteinKcal / totalCalories) * 100) - Math.round((carbsKcal / totalCalories) * 100),
  };

  const goalButtons: Array<{ key: FitnessGoalKey; label: string; icon: React.ReactNode }> = [
    { key: 'cut', label: copy.goalCut, icon: <TrendDown size={14} weight="bold" /> },
    { key: 'recomp', label: copy.goalRecomp, icon: <Scales size={14} weight="bold" /> },
    { key: 'bulk', label: copy.goalBulk, icon: <TrendUp size={14} weight="bold" /> },
  ];

  const macroColumns = [
    {
      label: copy.protein,
      grams: preset.proteinG,
      share: shares.protein,
      dot: DART_COLORS.protein,
      ink: DART_COLORS.proteinInkLight,
      extra: preset.proteinPerKg,
    },
    {
      label: copy.carbs,
      grams: preset.carbsG,
      share: shares.carbs,
      dot: DART_COLORS.carbs,
      ink: DART_COLORS.carbsInkLight,
    },
    {
      label: copy.fat,
      grams: preset.fatG,
      share: shares.fat,
      dot: DART_COLORS.fat,
      ink: DART_COLORS.fatInkLight,
    },
  ];

  return (
    <div className={cn('space-y-3.5', className)}>
      {/* AppSegmentedControl goal selector */}
      <div
        role="tablist"
        aria-label="Fitness goal"
        className="grid grid-cols-3 gap-1 rounded-full border border-[#6B8F77]/15 bg-[#FAF9F6] p-1"
      >
        {goalButtons.map((btn) => {
          const active = btn.key === goal;
          return (
            <button
              key={btn.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setGoal(btn.key)}
              className={cn(
                'inline-flex h-10 items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 text-[12px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-[0.98] sm:gap-1.5 sm:px-3 sm:text-[13px]',
                active
                  ? 'text-white shadow-sm'
                  : 'text-[#5C5652] hover:text-[#2D2926]'
              )}
              style={active ? { backgroundColor: GOAL_PRESETS[btn.key].accent } : undefined}
            >
              {btn.icon}
              <span className="truncate">{btn.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main TdeeDisplayCard Surface */}
      <div
        className="rounded-[24px] border border-[#6B8F77]/15 bg-white p-5 sm:p-6"
        style={{ boxShadow: DART_SHADOWS.cardElevatedLight }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-semibold text-[#5C5652]">{copy.dailyTarget}</span>
          <span
            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums"
            style={{
              backgroundColor: `${preset.accent}18`,
              color: preset.accent === DART_COLORS.bulkChampagne ? '#8A6B11' : preset.accent,
            }}
          >
            {preset.deltaNote}
          </span>
        </div>

        {/* MyPlanCalorieLine */}
        <div className="mt-2 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-[36px] font-bold leading-none tracking-[-0.03em] text-[#2D2926] tabular-nums sm:text-[40px]">
              <AnimatedNumber value={totalCalories} language={language} />
            </span>
            <span className="text-[14px] font-medium text-[#5C5652]">kcal</span>
          </div>

          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px]"
            style={{ backgroundColor: `${preset.accent}18`, color: preset.accent }}
            aria-hidden="true"
          >
            <Flame size={26} weight="duotone" />
          </div>
        </div>

        {/* MyPlanMacroSplit bar (P×4 + C×4 + F×9 proportional segments) */}
        <div className="mt-4 flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-[#EDE8E3]">
          <div
            className="h-full rounded-l-full transition-all duration-500 ease-out"
            style={{ width: `${shares.protein}%`, backgroundColor: DART_COLORS.protein }}
          />
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{ width: `${shares.carbs}%`, backgroundColor: DART_COLORS.carbs }}
          />
          <div
            className="h-full rounded-r-full transition-all duration-500 ease-out"
            style={{ width: `${shares.fat}%`, backgroundColor: DART_COLORS.fat }}
          />
        </div>

        {/* 3 Macro Columns */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {macroColumns.map((col) => (
            <div key={col.label} className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: col.dot }}
                />
                <span className="truncate text-[12px] font-medium text-[#5C5652]">{col.label}</span>
              </div>
              <p
                className="mt-1 font-display text-[19px] font-bold leading-tight tabular-nums"
                style={{ color: col.ink }}
              >
                <AnimatedNumber value={col.grams} language={language} /> g
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#6B655F] tabular-nums">
                {col.share}%{col.extra ? ` · ${col.extra}` : ''}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MyPlanWeeklyTargetGroup interactive switches */}
      <div
        className="rounded-[20px] border border-[#6B8F77]/15 bg-white/95 px-4 py-3"
        style={{ boxShadow: DART_SHADOWS.cardLight }}
      >
        <p className="mb-2 text-[11px] font-semibold text-[#6B655F]">{copy.weeklyAdjustTitle}</p>
        <div className="divide-y divide-[#EDE8E3]">
          <SwitchRow
            label={copy.weeklyTargetSwitch}
            checked={autoWeeklyTarget}
            onToggle={() => setAutoWeeklyTarget((v) => !v)}
          />
          <SwitchRow
            label={copy.weeklyBalanceSwitch}
            checked={weeklyBalance}
            onToggle={() => setWeeklyBalance((v) => !v)}
          />
        </div>
      </div>
    </div>
  );
}

function SwitchRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 first:pt-0.5 last:pb-0.5">
      <span className="text-[13px] font-medium text-[#2D2926]">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onToggle}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal',
          checked ? 'bg-[#6B8F77]' : 'bg-[#D8D3CE]'
        )}
      >
        <span
          className={cn(
            'inline-block h-4.5 w-4.5 h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-200',
            checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
          )}
        />
      </button>
    </div>
  );
}
