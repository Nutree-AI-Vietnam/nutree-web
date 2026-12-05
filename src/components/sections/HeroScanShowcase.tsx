'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CaretDown, Check, Plus, Sparkle } from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { DART_UI_COPY } from '@/components/dart/dart-copy';
import { DART_COLORS, DART_SHADOWS } from '@/components/dart/dart-tokens';
import { MacroBeakerCard, type MacroDaySnapshot } from '@/components/dart/MacroBeakerCard';
import { MealActivityCard } from '@/components/dart/MealActivityCard';
import { WeekCalendarPill, type WeekDayOption } from '@/components/dart/WeekCalendarPill';
import { HeroWeekBudget } from '@/components/sections/HeroWeekBudget';
import { useLocale } from '@/lib/locale-context';

const HERO_WEEK_DAYS: WeekDayOption[] = [
  { index: 0, dayNumber: 30, hasLog: true },
  { index: 1, dayNumber: 1, hasLog: true },
  { index: 2, dayNumber: 2, hasLog: true },
  { index: 3, dayNumber: 3, hasLog: true, isToday: true },
  { index: 4, dayNumber: 4, hasLog: false },
  { index: 5, dayNumber: 5, hasLog: false },
  { index: 6, dayNumber: 6, hasLog: false },
];

// Each day reflects Nutree's weekly calorie rebalance story:
// Wed goes over (+340 kcal); Thu–Sun gently rebalance (-85 kcal/day) while protein target stays fixed.
const HERO_DAY_SNAPSHOTS: MacroDaySnapshot[] = [
  {
    consumedCalories: 2090,
    baseCalories: 2150,
    weeklyBalanceDelta: 0,
    activityCalories: 180,
    protein: { consumed: 158, target: 162 },
    carbs: { consumed: 224, target: 238 },
    fat: { consumed: 58, target: 62 },
  },
  {
    consumedCalories: 2010,
    baseCalories: 2150,
    weeklyBalanceDelta: 30,
    activityCalories: 210,
    protein: { consumed: 161, target: 162 },
    carbs: { consumed: 214, target: 244 },
    fat: { consumed: 55, target: 63 },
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
    consumedCalories: 1180,
    baseCalories: 2150,
    weeklyBalanceDelta: -85,
    activityCalories: 240,
    protein: { consumed: 114, target: 162 },
    carbs: { consumed: 118, target: 220 },
    fat: { consumed: 34, target: 58 },
  },
  {
    consumedCalories: 615,
    baseCalories: 2150,
    weeklyBalanceDelta: -85,
    activityCalories: 160,
    protein: { consumed: 58, target: 162 },
    carbs: { consumed: 62, target: 220 },
    fat: { consumed: 16, target: 58 },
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

const FEATURED_MEAL = {
  calories: 595,
  protein: 64,
  carbs: 52,
  fat: 14,
  imageSrc: '/images/dart/scan-grilled-chicken-bowl.webp',
};

// Matches 4/4/9 formula: 46*4 + 42*4 + 20*9 = 532 kcal, hitting the 46g protein prompt cleanly.
const COACH_DINNER = {
  calories: 532,
  protein: 46,
  carbs: 42,
  fat: 20,
  imageSrc: '/images/dart/suggest-salmon-avocado.webp',
};

/**
 * Frameless, live-rendered Dart component hero stage (replaces static PhoneMockup screenshot):
 * - Interactive WeekCalendarPill at top (click any day to watch the liquid beakers adapt)
 * - Centerpiece MacroBeakerCard with animated superellipse Liquid Glass Beakers & rolling numbers
 * - Floating MealActivityCard + HeroWeekBudget synced with the selected day
 * - Interactive AI Coach chip that expands a live dinner suggestion you can log right into the beakers
 */
export function HeroScanShowcase() {
  const { language } = useLocale();
  const reduceMotion = useReducedMotion();
  const [selectedDay, setSelectedDay] = useState(3);
  const [mealLogged, setMealLogged] = useState(true);
  const [coachOpen, setCoachOpen] = useState(false);
  const [dinnerLogged, setDinnerLogged] = useState(false);
  const copy = DART_UI_COPY[language];

  const base = HERO_DAY_SNAPSHOTS[selectedDay];

  const isToday = selectedDay === 3;
  const kcalDelta = isToday
    ? (mealLogged ? 0 : -FEATURED_MEAL.calories) + (dinnerLogged ? COACH_DINNER.calories : 0)
    : 0;
  const pDelta = isToday
    ? (mealLogged ? 0 : -FEATURED_MEAL.protein) + (dinnerLogged ? COACH_DINNER.protein : 0)
    : 0;
  const cDelta = isToday
    ? (mealLogged ? 0 : -FEATURED_MEAL.carbs) + (dinnerLogged ? COACH_DINNER.carbs : 0)
    : 0;
  const fDelta = isToday
    ? (mealLogged ? 0 : -FEATURED_MEAL.fat) + (dinnerLogged ? COACH_DINNER.fat : 0)
    : 0;

  const snapshot: MacroDaySnapshot =
    kcalDelta !== 0 || pDelta !== 0 || cDelta !== 0 || fDelta !== 0
      ? {
          ...base,
          consumedCalories: Math.max(0, base.consumedCalories + kcalDelta),
          protein: {
            ...base.protein,
            consumed: Math.max(0, base.protein.consumed + pDelta),
          },
          carbs: {
            ...base.carbs,
            consumed: Math.max(0, base.carbs.consumed + cDelta),
          },
          fat: {
            ...base.fat,
            consumed: Math.max(0, base.fat.consumed + fDelta),
          },
        }
      : base;

  return (
    <div className="relative mx-auto w-full max-w-[540px] py-2 lg:max-w-[580px]">
      {/* Architectural botanical backdrop glow + fine dot grid (zero phone bezel) */}
      <div
        aria-hidden="true"
        className="dart-canvas-dots pointer-events-none absolute -inset-4 rounded-[40px] opacity-65 sm:-inset-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-8 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(41,182,161,0.22)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-8 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(107,143,119,0.20)_0%,transparent_70%)]"
      />

      {/* Sculptural Layered Dart UI Stack */}
      <div className="relative z-10 space-y-3.5">
        {/* Layer 1: Interactive WeekCalendarPill */}
        <div className="hero-pop" style={{ animationDelay: '120ms' }}>
          <WeekCalendarPill
            language={language}
            days={HERO_WEEK_DAYS}
            selectedIndex={selectedDay}
            onSelectDay={setSelectedDay}
          />
        </div>

        {/* Layer 2: Centerpiece MacroBeakerCard (Nutree's signature superellipse liquid beakers) */}
        <div className="hero-pop relative" style={{ animationDelay: '220ms' }}>
          <MacroBeakerCard
            snapshot={snapshot}
            language={language}
            headerSlot={
              <span className="inline-flex items-center gap-1 rounded-full bg-[#6B8F77]/15 px-2.5 py-1 text-[11px] font-semibold text-[#4F6F5A]">
                <Sparkle size={12} weight="fill" />
                <span>{copy.sampleBadge}</span>
              </span>
            }
          />
        </div>

        {/* Layer 3: Asymmetric dual row (Scanned MealActivityCard + Coach chip | Weekly Budget Rebalance) */}
        <div className="grid gap-3.5 sm:grid-cols-[1.15fr_0.95fr] sm:items-start">
          <div className="hero-pop space-y-2.5 sm:-mt-1" style={{ animationDelay: '340ms' }}>
            <MealActivityCard
              title={copy.dishHeroTitle}
              time={copy.dishHeroTime}
              imageSrc={FEATURED_MEAL.imageSrc}
              calories={FEATURED_MEAL.calories}
              protein={FEATURED_MEAL.protein}
              carbs={FEATURED_MEAL.carbs}
              fat={FEATURED_MEAL.fat}
              language={language}
              animateScan
              logged={mealLogged}
              onToggleLog={() => {
                setSelectedDay(3);
                setMealLogged((prev) => !prev);
              }}
            />

            {/* Interactive AI Coach prompt pill anchored right under MealActivityCard */}
            <div>
              <button
                type="button"
                onClick={() => setCoachOpen((open) => !open)}
                aria-expanded={coachOpen}
                className={cn(
                  'group inline-flex max-w-full items-center gap-2 rounded-full border py-1.5 pl-2 pr-3 text-[11.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-[0.98]',
                  coachOpen
                    ? 'border-[#1A4739]/25 bg-[#1A4739] text-white shadow-sm'
                    : 'border-[#6B8F77]/25 bg-white/95 text-[#2D2926] shadow-sm hover:border-[#1A4739]/35 hover:bg-white'
                )}
              >
                <span
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors',
                    coachOpen
                      ? 'bg-[#A3E635] text-[#1A4739]'
                      : 'bg-[#1A4739] text-[#A3E635]'
                  )}
                >
                  <Sparkle size={11} weight="fill" />
                </span>
                <span className="truncate">{copy.askNutreePrompt}</span>
                <CaretDown
                  size={12}
                  weight="bold"
                  className={cn(
                    'shrink-0 transition-transform duration-200',
                    coachOpen
                      ? 'rotate-180 text-white/80'
                      : 'text-[#5C5652] group-hover:text-[#1A4739]'
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {coachOpen && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-2 rounded-[18px] border border-[#6B8F77]/20 bg-white p-2.5"
                    style={{ boxShadow: DART_SHADOWS.cardElevatedLight }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px] bg-[#EDE8E3]">
                        <Image
                          src={COACH_DINNER.imageSrc}
                          alt={copy.dishSuggestPrimary}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#4F6F5A]">
                          <Sparkle size={9} weight="fill" />
                          {copy.mealDinnerTag}
                        </span>
                        <p className="truncate font-display text-[12.5px] font-bold text-[#2D2926]">
                          {copy.dishSuggestPrimary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#EDE8E3] pt-2">
                      <div className="flex flex-wrap items-center gap-x-2 text-[10.5px] font-semibold tabular-nums">
                        <span className="text-[#2D2926]">{COACH_DINNER.calories} kcal</span>
                        <span style={{ color: DART_COLORS.proteinInkLight }}>{COACH_DINNER.protein}g P</span>
                        <span style={{ color: DART_COLORS.carbsInkLight }}>{COACH_DINNER.carbs}g C</span>
                        <span style={{ color: DART_COLORS.fatInkLight }}>{COACH_DINNER.fat}g F</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDay(3);
                          setDinnerLogged((prev) => !prev);
                        }}
                        aria-pressed={dinnerLogged}
                        className={cn(
                          'inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-95',
                          dinnerLogged
                            ? 'bg-[#10B981]/15 text-[#047857]'
                            : 'bg-[#1A4739] text-white hover:bg-[#14372C]'
                        )}
                      >
                        {dinnerLogged ? (
                          <>
                            <Check size={12} weight="bold" />
                            <span>{copy.loggedBadge}</span>
                          </>
                        ) : (
                          <>
                            <Plus size={12} weight="bold" />
                            <span>{copy.logMealBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="hero-pop" style={{ animationDelay: '440ms' }}>
            <HeroWeekBudget
              language={language}
              activeDayIndex={selectedDay}
              onSelectDay={setSelectedDay}
              className={cn('w-full')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
