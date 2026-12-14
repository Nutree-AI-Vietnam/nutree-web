'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Barcode, CheckCircle, FileText, ForkKnife } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { DART_UI_COPY } from './dart-copy';
import { DART_COLORS, DART_SHADOWS, formatDartNumber } from './dart-tokens';

type ScanMode = 'food' | 'barcode' | 'label';

const VIEWFINDER_CORNERS = [
  'left-4 top-4 rounded-tl-xl border-l-[2.5px] border-t-[2.5px]',
  'right-4 top-4 rounded-tr-xl border-r-[2.5px] border-t-[2.5px]',
  'bottom-4 left-4 rounded-bl-xl border-b-[2.5px] border-l-[2.5px]',
  'bottom-4 right-4 rounded-br-xl border-b-[2.5px] border-r-[2.5px]',
];

/**
 * Direct React port of:
 * - lib/features/meal_scanner/presentation/widgets/controls/scan_overlay_mode_tiles.dart
 * - lib/features/meal_scanner/presentation/widgets/controls/scan_focus_frame_painters.dart
 * - lib/features/meal_edit/presentation/widgets/meal_edit_ingredients_list.dart
 *
 * Frameless scanner viewport + interactive Food/Barcode/Label pill + live ingredient cards.
 */
export function AiScannerStage({
  language,
  className,
  answerFirst = false,
}: {
  language: HomeLanguage;
  className?: string;
  /** Puts the calorie total ahead of the ingredient label. The homepage demo leaves this off. */
  answerFirst?: boolean;
}) {
  const [mode, setMode] = useState<ScanMode>('food');
  const copy = DART_UI_COPY[language];

  const modes: Array<{ id: ScanMode; label: string; icon: React.ReactNode }> = [
    { id: 'food', label: copy.scanModeFood, icon: <ForkKnife size={15} weight="bold" /> },
    { id: 'barcode', label: copy.scanModeBarcode, icon: <Barcode size={15} weight="bold" /> },
    { id: 'label', label: copy.scanModeLabel, icon: <FileText size={15} weight="bold" /> },
  ];

  const totalKcal = copy.ingredients.reduce((acc, item) => acc + item.baseKcal, 0);

  return (
    <div className={cn('space-y-3.5', className)}>
      {/* Frameless Camera Viewfinder Canvas */}
      <div
        className="relative overflow-hidden rounded-[24px] bg-[#0F1F1A]"
        style={{ boxShadow: DART_SHADOWS.cardElevatedLight }}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {mode === 'food' && (
            <>
              <Image
                src="/images/dart/scan-grilled-chicken-bowl.webp"
                alt={copy.dishHeroTitle}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F1A]/75 via-transparent to-[#0F1F1A]/15" />

              {/* Animated AI scan sweep */}
              <div
                aria-hidden="true"
                className="dart-scan-sweep pointer-events-none absolute inset-x-6 top-0 h-16 bg-gradient-to-b from-transparent via-[#29B6A1]/25 to-[#29B6A1]/70"
              />

              {/* ScanFocusFrame corners */}
              {VIEWFINDER_CORNERS.map((cls) => (
                <span key={cls} aria-hidden="true" className={cn('absolute h-6 w-6 border-white/90', cls)} />
              ))}
            </>
          )}

          {mode === 'barcode' && (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#132620] to-[#0F1F1A] px-6 text-white">
              <div className="relative flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-white/15 bg-white/95 px-5 py-4 text-[#0F1F1A] shadow-lg">
                {/* Realistic EAN-13 bar widths */}
                <div className="flex h-12 w-full items-stretch justify-between gap-[2px]" aria-hidden="true">
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2].map((w, i) => (
                    <span
                      key={i}
                      className="h-full bg-[#0F1F1A]"
                      style={{ width: `${w * 2}px` }}
                    />
                  ))}
                </div>
                <span className="mt-1.5 font-mono text-[11px] tracking-[0.22em] text-[#3F4A45] tabular-nums">
                  8 935049 501247
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 top-1/2 h-[2px] -translate-y-1/2 bg-[#29B6A1] shadow-[0_0_12px_#29B6A1]"
                />
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#8FD3B8]">
                <CheckCircle size={15} weight="fill" />
                <span>{copy.barcodeProduct}</span>
              </div>
            </div>
          )}

          {mode === 'label' && (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#132620] to-[#0F1F1A] p-5">
              <div className="w-full max-w-[270px] rounded-2xl border border-white/15 bg-[#FAF9F6] p-3.5 text-[#2D2926] shadow-lg">
                <div className="flex items-center justify-between border-b-2 border-[#2D2926] pb-1.5">
                  <span className="font-display text-[12px] font-extrabold uppercase tracking-tight">
                    Nutrition Facts
                  </span>
                  <span className="text-[10px] font-medium text-[#5C5652]">{copy.labelServing}</span>
                </div>
                <div className="mt-2 space-y-1 text-[11.5px] tabular-nums">
                  <div className="flex justify-between font-bold">
                    <span>{copy.calories}</span>
                    <span>210 kcal</span>
                  </div>
                  <div className="flex justify-between text-[#B83C0A] font-semibold">
                    <span>{copy.protein}</span>
                    <span>20 g</span>
                  </div>
                  <div className="flex justify-between text-[#0F766E] font-semibold">
                    <span>{copy.carbs}</span>
                    <span>18 g</span>
                  </div>
                  <div className="flex justify-between text-[#92400E] font-semibold">
                    <span>{copy.fat}</span>
                    <span>6 g</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ScanOverlayModeTiles (dark glass pill at bottom of viewfinder) */}
          <div className="absolute inset-x-3 bottom-3 flex justify-center">
            <div
              role="tablist"
              aria-label="Scan mode"
              className="grid w-full max-w-[320px] grid-cols-3 gap-1 rounded-full border border-white/15 bg-[#1C2B26]/75 p-1 backdrop-blur-md"
            >
              {modes.map((item) => {
                const selected = item.id === mode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setMode(item.id)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[11px] font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal active:scale-[0.97]',
                      selected
                        ? 'bg-white text-[#0F1F1A] shadow-sm'
                        : 'text-white/90 hover:bg-white/10'
                    )}
                  >
                    {item.icon}
                    <span className="truncate px-1 leading-none">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Live Output Card (MealEditIngredientsList) */}
      <div
        className="rounded-[22px] border border-[#6B8F77]/15 bg-white p-4"
        style={{ boxShadow: DART_SHADOWS.cardLight }}
      >
        {mode === 'food' && (
          <>
            {answerFirst ? (
              <p className="mb-3 font-display text-4xl font-extrabold tracking-tight text-[#1A4739] tabular-nums">
                {formatDartNumber(totalKcal, language)} kcal
              </p>
            ) : null}
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-[#5C5652]">{copy.ingredientsTitle}</span>
              {answerFirst ? null : (
                <span className="rounded-full bg-[#1A4739]/10 px-2.5 py-0.5 text-[12px] font-bold text-[#1A4739] tabular-nums">
                  {formatDartNumber(totalKcal, language)} kcal
                </span>
              )}
            </div>
            <div className="space-y-2">
              {copy.ingredients.slice(0, 3).map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 rounded-[14px] border border-[#EDE8E3] bg-[#FAF9F6]/70 px-3 py-2"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#6B8F77]/15 bg-[#6B8F77]/10 text-[18px]"
                  >
                    {item.emoji}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-[#2D2926]">
                    {item.name}
                  </span>
                  <span className="rounded-full bg-[#5C5652]/10 px-2 py-0.5 text-[11.5px] font-semibold text-[#475569] tabular-nums">
                    {item.baseKcal} kcal
                  </span>
                  <span className="w-11 text-right text-[12.5px] font-medium text-[#5C5652] tabular-nums">
                    {item.baseGrams}g
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {mode === 'barcode' && (
          <div className={cn('flex gap-3', answerFirst ? 'flex-col' : 'items-center justify-between')}>
            {answerFirst ? (
              <p className="font-display text-4xl font-extrabold tracking-tight text-[#1A4739] tabular-nums">95 kcal</p>
            ) : null}
            <div>
              <p className="font-display text-[15px] font-bold text-[#2D2926]">{copy.barcodeProduct}</p>
              <p className="mt-0.5 text-[12px] text-[#5C5652]">{copy.barcodeBrand}</p>
            </div>
            <div className="flex items-center gap-1.5">
              {answerFirst ? null : (
                <span className="rounded-full bg-[#5C5652]/10 px-2.5 py-1 text-[12px] font-bold text-[#475569] tabular-nums">
                  95 kcal
                </span>
              )}
              <span
                className="rounded-full px-2.5 py-1 text-[12px] font-bold tabular-nums"
                style={{ backgroundColor: 'rgba(255,107,53,0.12)', color: DART_COLORS.proteinInkLight }}
              >
                17g P
              </span>
            </div>
          </div>
        )}

        {mode === 'label' && (
          <div className={cn('flex gap-3', answerFirst ? 'flex-col' : 'items-center justify-between')}>
            {answerFirst ? (
              <p className="font-display text-4xl font-extrabold tracking-tight text-[#1A4739] tabular-nums">210 kcal</p>
            ) : null}
            <div>
              <p className="font-display text-[15px] font-bold text-[#2D2926]">{copy.labelTitle}</p>
              <p className="mt-0.5 text-[12px] text-[#5C5652]">{copy.labelServing}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="rounded-full px-2.5 py-1 text-[12px] font-bold tabular-nums"
                style={{ backgroundColor: 'rgba(255,107,53,0.12)', color: DART_COLORS.proteinInkLight }}
              >
                20g P
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[12px] font-bold tabular-nums"
                style={{ backgroundColor: 'rgba(41,182,161,0.12)', color: DART_COLORS.carbsInkLight }}
              >
                18g C
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[12px] font-bold tabular-nums"
                style={{ backgroundColor: 'rgba(255,170,0,0.14)', color: DART_COLORS.fatInkLight }}
              >
                6g F
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
