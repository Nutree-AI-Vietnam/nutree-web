'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { DART_UI_COPY } from './dart-copy';
import { MacroBeakerCard, type MacroDaySnapshot } from './MacroBeakerCard';
import { WeekCalendarPill, type WeekDayOption } from './WeekCalendarPill';
import { HeroWeekBudget } from '@/components/sections/HeroWeekBudget';

const WEEK_DAYS: WeekDayOption[] = [
  { index: 0, dayNumber: 30, hasLog: true },
  { index: 1, dayNumber: 1, hasLog: true },
  { index: 2, dayNumber: 2, hasLog: true },
  { index: 3, dayNumber: 3, hasLog: true, isToday: true },
  { index: 4, dayNumber: 4, hasLog: false },
  { index: 5, dayNumber: 5, hasLog: false },
  { index: 6, dayNumber: 6, hasLog: false },
];

// Realistic 7-day weekly budget story:
// Mon & Tue on plan, Wed has a big dinner (+340 kcal), Thu–Sun each rebalance by -85 kcal while protein stays fixed.
const DAY_SNAPSHOTS: MacroDaySnapshot[] = [
  {
    consumedCalories: 2110,
    baseCalories: 2150,
    weeklyBalanceDelta: 0,
    activityCalories: 180,
    protein: { consumed: 158, target: 162 },
    carbs: { consumed: 230, target: 238 },
    fat: { consumed: 60, target: 62 },
  },
  {
    consumedCalories: 2040,
    baseCalories: 2150,
    weeklyBalanceDelta: 35,
    activityCalories: 240,
    protein: { consumed: 160, target: 162 },
    carbs: { consumed: 222, target: 244 },
    fat: { consumed: 56, target: 63 },
  },
  {
    consumedCalories: 2490,
    baseCalories: 2150,
    weeklyBalanceDelta: 0,
    activityCalories: 0,
    protein: { consumed: 164, target: 162 },
    carbs: { consumed: 298, target: 238 },
    fat: { consumed: 74, target: 62 },
  },
  {
    consumedCalories: 1215,
    baseCalories: 2150,
    weeklyBalanceDelta: -85,
    activityCalories: 240,
    protein: { consumed: 112, target: 162 },
    carbs: { consumed: 124, target: 220 },
    fat: { consumed: 36, target: 58 },
  },
  {
    consumedCalories: 640,
    baseCalories: 2150,
    weeklyBalanceDelta: -85,
    activityCalories: 150,
    protein: { consumed: 54, target: 162 },
    carbs: { consumed: 68, target: 220 },
    fat: { consumed: 18, target: 58 },
  },
  {
    consumedCalories: 0,
    baseCalories: 2150,
    weeklyBalanceDelta: -85,
    activityCalories: 0,
    protein: { consumed: 0, target: 162 },
    carbs: { consumed: 0, target: 220 },
    fat: { consumed: 0, target: 58 },
  },
  {
    consumedCalories: 0,
    baseCalories: 2150,
    weeklyBalanceDelta: -85,
    activityCalories: 0,
    protein: { consumed: 0, target: 162 },
    carbs: { consumed: 0, target: 220 },
    fat: { consumed: 0, target: 58 },
  },
];

/**
 * Interactive weekly adaptive dashboard combining:
 * - WeekCalendarPill (tap any day Mon..Sun)
 * - MacroBeakerCard (liquid glass beakers animate fill + week balance delta)
 * - Weekly calorie budget bars synced to the selected day
 */
export function AdaptiveWeekDashboardStage({
  language,
  className,
}: {
  language: HomeLanguage;
  className?: string;
}) {
  const [selectedDay, setSelectedDay] = useState(3);
  const copy = DART_UI_COPY[language];

  return (
    <div className={cn('space-y-3', className)}>
      <WeekCalendarPill
        language={language}
        days={WEEK_DAYS}
        selectedIndex={selectedDay}
        onSelectDay={setSelectedDay}
      />

      <MacroBeakerCard
        snapshot={DAY_SNAPSHOTS[selectedDay]}
        language={language}
        compact
        headerSlot={
          <span className="text-[11px] font-medium text-[#6B655F]">{copy.tapDayHint}</span>
        }
      />

      <HeroWeekBudget
        language={language}
        activeDayIndex={selectedDay}
        onSelectDay={setSelectedDay}
        className="w-full"
      />
    </div>
  );
}
