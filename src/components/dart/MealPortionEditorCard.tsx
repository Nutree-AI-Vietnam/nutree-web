'use client';

import { useState } from 'react';
import { CheckCircle } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { AnimatedNumber } from './AnimatedNumber';
import { DART_UI_COPY } from './dart-copy';
import { DART_COLORS, DART_SHADOWS } from './dart-tokens';

const PORTION_OPTIONS = [
  { factor: 0.5, label: '½×' },
  { factor: 0.75, label: '¾×' },
  { factor: 1, label: '1×' },
  { factor: 1.5, label: '1½×' },
  { factor: 2, label: '2×' },
] as const;

/**
 * Direct React port of:
 * - lib/features/meal_edit/presentation/widgets/meal_portion_strip.dart
 * - lib/features/meal_edit/presentation/widgets/meal_edit_ingredients_list.dart
 * - lib/features/nutrition_tracking/presentation/widgets/day_nutrition_score_row.dart
 */
export function MealPortionEditorCard({
  language,
  className,
}: {
  language: HomeLanguage;
  className?: string;
}) {
  const [factor, setFactor] = useState<number>(1);
  const copy = DART_UI_COPY[language];

  const totals = copy.ingredients.reduce(
    (acc, ing) => ({
      kcal: acc.kcal + Math.round(ing.baseKcal * factor),
      p: acc.p + Math.round(ing.baseP * factor),
      c: acc.c + Math.round(ing.baseC * factor),
      f: acc.f + Math.round(ing.baseF * factor),
    }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  );

  // Dynamic nutrition score ring (86..94 depending on balanced portion)
  const score = factor === 1 ? 92 : factor === 0.75 || factor === 1.5 ? 88 : 82;
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - score / 100);

  return (
    <div className={cn('space-y-3.5', className)}>
      {/* DayNutritionScoreRow card */}
      <div
        className="flex items-center gap-3.5 rounded-[22px] border border-[#6B8F77]/15 bg-white p-4"
        style={{ boxShadow: DART_SHADOWS.cardLight }}
      >
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
          <svg viewBox="0 0 46 46" className="h-12 w-12 -rotate-90" aria-hidden="true">
            <circle cx="23" cy="23" r={radius} fill="none" stroke="#EDE8E3" strokeWidth="4" />
            <circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke={DART_COLORS.darkSage}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </svg>
          <span className="absolute font-display text-[15px] font-bold text-[#2D2926] tabular-nums">
            <AnimatedNumber value={score} language={language} />
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[14px] font-semibold text-[#2D2926]">
            {copy.nutritionScoreTitle}, {copy.scoreGreat}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#5C5652]">
            <span className="inline-flex items-center gap-1">
              <CheckCircle size={13} weight="fill" className="text-[#10B981]" />
              {copy.reasonProteinGood}
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle size={13} weight="fill" className="text-[#10B981]" />
              {copy.reasonFiberGood}
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle size={13} weight="fill" className="text-[#10B981]" />
              {copy.reasonSugarLow}
            </span>
          </div>
        </div>
      </div>

      {/* Main Editable Meal Card */}
      <div
        className="rounded-[24px] border border-[#6B8F77]/15 bg-white p-5"
        style={{ boxShadow: DART_SHADOWS.cardElevatedLight }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[16px] font-bold text-[#2D2926]">
              {copy.dishHeroTitle}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 tabular-nums">
              <span className="rounded-full bg-[#1A4739]/10 px-2.5 py-0.5 text-[12px] font-bold text-[#1A4739]">
                <AnimatedNumber value={totals.kcal} language={language} /> kcal
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[11.5px] font-bold"
                style={{ backgroundColor: 'rgba(255,107,53,0.11)', color: DART_COLORS.proteinInkLight }}
              >
                <AnimatedNumber value={totals.p} language={language} />g {copy.protein}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[11.5px] font-bold"
                style={{ backgroundColor: 'rgba(41,182,161,0.12)', color: DART_COLORS.carbsInkLight }}
              >
                <AnimatedNumber value={totals.c} language={language} />g {copy.carbs}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[11.5px] font-bold"
                style={{ backgroundColor: 'rgba(255,170,0,0.13)', color: DART_COLORS.fatInkLight }}
              >
                <AnimatedNumber value={totals.f} language={language} />g {copy.fat}
              </span>
            </div>
          </div>
        </div>

        {/* MealPortionStrip (exact AppSegmentedControl ½×, ¾×, 1×, 1½×, 2×) */}
        <div className="mt-4">
          <p className="mb-1.5 text-[11.5px] font-semibold text-[#6B655F]">{copy.portionLabel}</p>
          <div
            role="radiogroup"
            aria-label={copy.portionLabel}
            className="grid grid-cols-5 gap-1 rounded-full bg-[#FAF9F6] p-1 ring-1 ring-[#EDE8E3]"
          >
            {PORTION_OPTIONS.map((opt) => {
              const selected = opt.factor === factor;
              return (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setFactor(opt.factor)}
                  className={cn(
                    'h-9 rounded-full text-[13px] font-semibold tabular-nums transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-[0.96]',
                    selected
                      ? 'bg-[#1A4739] text-white shadow-sm'
                      : 'text-[#5C5652] hover:bg-white hover:text-[#2D2926]'
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live-scaled Ingredient Rows */}
        <div className="mt-4 space-y-2">
          {copy.ingredients.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-[14px] border border-[#EDE8E3] bg-[#FAF9F6]/65 px-3 py-2 transition-colors"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#6B8F77]/15 bg-[#6B8F77]/10 text-[16px]"
              >
                {item.emoji}
              </span>
              <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-[#2D2926]">
                {item.name}
              </span>
              <span className="rounded-full bg-[#5C5652]/10 px-2 py-0.5 text-[11.5px] font-semibold text-[#475569] tabular-nums">
                {Math.round(item.baseKcal * factor)} kcal
              </span>
              <span className="w-12 text-right text-[12.5px] font-medium text-[#5C5652] tabular-nums">
                {Math.round(item.baseGrams * factor)} g
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
