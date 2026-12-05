'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CaretRight, Check, Clock, Sparkle } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { DART_UI_COPY } from './dart-copy';
import { DART_COLORS, DART_SHADOWS, formatDartNumber } from './dart-tokens';

interface MealOption {
  id: string;
  nameKey: 'dishSuggestPrimary' | 'dishSuggestAlt1' | 'dishSuggestAlt2';
  image: string;
  prepMinutes: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

const SUGGESTION_POOL: MealOption[] = [
  {
    id: 'salmon',
    nameKey: 'dishSuggestPrimary',
    image: '/images/dart/suggest-salmon-avocado.webp',
    prepMinutes: 15,
    calories: 540,
    protein: 44,
    carbs: 42,
    fat: 21,
  },
  {
    id: 'chicken',
    nameKey: 'dishSuggestAlt1',
    image: '/images/dart/scan-grilled-chicken-bowl.webp',
    prepMinutes: 18,
    calories: 510,
    protein: 48,
    carbs: 49,
    fat: 12,
  },
  {
    id: 'beef',
    nameKey: 'dishSuggestAlt2',
    image: '/blog/an-bao-nhieu-protein-de-giam-mo/bua-com-giam-mo-uc-ga-com-trang-rau-muong.jpg',
    prepMinutes: 12,
    calories: 485,
    protein: 41,
    carbs: 52,
    fat: 11,
  },
];

/**
 * Direct React port of:
 * - lib/features/coach/presentation/widgets/coach_next_meal_card.dart
 * - lib/features/coach/presentation/widgets/coach_insight_chip.dart
 *
 * Featured dish card with photo, tag pill, prep time, kcal + colored macro dots,
 * Log / See recipe buttons, and clickable alternatives that swap into the featured card.
 */
export function CoachNextMealCard({
  language,
  className,
}: {
  language: HomeLanguage;
  className?: string;
}) {
  const [featuredId, setFeaturedId] = useState<string>('salmon');
  const [loggedIds, setLoggedIds] = useState<Record<string, boolean>>({});
  const copy = DART_UI_COPY[language];

  const featured = SUGGESTION_POOL.find((m) => m.id === featuredId) ?? SUGGESTION_POOL[0];
  const alternatives = SUGGESTION_POOL.filter((m) => m.id !== featured.id);
  const isLogged = Boolean(loggedIds[featured.id]);

  return (
    <div className={cn('space-y-3', className)}>
      {/* CoachInsightChip prompt pill */}
      <div
        className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#6B8F77]/20 bg-white py-1.5 pl-2 pr-3.5 text-[13px] font-semibold text-[#2D2926]"
        style={{ boxShadow: DART_SHADOWS.cardLight }}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1A4739] text-[#A3E635]">
          <Sparkle size={13} weight="fill" />
        </span>
        <span className="truncate">{copy.askNutreePrompt}</span>
      </div>

      {/* Featured Recipe Squircle Card */}
      <div
        className="overflow-hidden rounded-[24px] border border-[#EDE8E3] bg-white"
        style={{ boxShadow: DART_SHADOWS.cardElevatedLight }}
      >
        <div className="relative h-40 w-full overflow-hidden bg-[#EDE8E3]">
          <Image
            src={featured.image}
            alt={copy[featured.nameKey]}
            fill
            unoptimized
            className="object-cover transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 460px"
          />
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#1A4739] shadow-sm backdrop-blur-sm">
            {copy.mealDinnerTag}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <h3 className="font-display text-[18px] font-semibold leading-snug tracking-[-0.02em] text-[#2D2926]">
            {copy[featured.nameKey]}
          </h3>

          <div className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#6B655F] tabular-nums">
            <Clock size={13} weight="bold" />
            <span>
              {copy.minutesShort(featured.prepMinutes)} · {copy.perServing}
            </span>
          </div>

          {/* Kcal + mini macro dot row (exact CoachNextMealCard layout) */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] tabular-nums">
            <span className="font-display font-bold text-[#2D2926]">
              {formatDartNumber(featured.calories, language)} kcal
            </span>
            <MiniMacroDot color={DART_COLORS.protein} text={`${featured.protein}g ${copy.protein.toLowerCase()}`} />
            <MiniMacroDot color={DART_COLORS.carbs} text={`${featured.carbs}g ${copy.carbs.toLowerCase()}`} />
            <MiniMacroDot color={DART_COLORS.fat} text={`${featured.fat}g ${copy.fat.toLowerCase()}`} />
          </div>

          {/* Dual action row (_MealActions) */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                setLoggedIds((prev) => ({ ...prev, [featured.id]: !prev[featured.id] }))
              }
              className={cn(
                'inline-flex h-10 items-center justify-center gap-1.5 rounded-[14px] px-3 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-[0.98]',
                isLogged
                  ? 'bg-[#6B8F77] text-white'
                  : 'bg-[#1A4739] text-white hover:bg-[#2D8B70]'
              )}
            >
              {isLogged && <Check size={15} weight="bold" />}
              <span>{isLogged ? copy.loggedBadge : copy.logMealBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setFeaturedId(alternatives[0].id)}
              className="inline-flex h-10 items-center justify-center gap-1 rounded-[14px] border border-[#1A4739]/30 px-3 text-[13px] font-semibold text-[#1A4739] transition-colors hover:border-[#1A4739] hover:bg-[#1A4739]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
            >
              <span>{copy.seeRecipeBtn}</span>
              <ArrowUpRight size={14} weight="bold" />
            </button>
          </div>
        </div>
      </div>

      {/* Clickable Alternatives List */}
      <div className="space-y-1.5">
        <p className="px-1 text-[11.5px] font-semibold text-[#6B655F]">
          {copy.alternativesLabel(alternatives.length)}
        </p>
        {alternatives.map((alt) => (
          <button
            key={alt.id}
            type="button"
            onClick={() => setFeaturedId(alt.id)}
            className="flex w-full items-center justify-between gap-3 rounded-[16px] border border-[#EDE8E3] bg-white px-3.5 py-2.5 text-left transition-all duration-200 hover:border-[#6B8F77]/45 hover:bg-[#FAF9F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-[#2D2926]">
                {copy[alt.nameKey]}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#6B655F] tabular-nums">
                {copy.minutesShort(alt.prepMinutes)} · {formatDartNumber(alt.calories, language)} kcal · {alt.protein}g {copy.protein.toLowerCase()}
              </p>
            </div>
            <CaretRight size={15} weight="bold" className="shrink-0 text-[#6B655F]" />
          </button>
        ))}
      </div>
    </div>
  );
}

function MiniMacroDot({ color, text }: { color: string; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5C5652]">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      <span>{text}</span>
    </span>
  );
}
