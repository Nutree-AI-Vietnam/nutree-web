'use client';

import { Barcode, Camera, FileText, ForkKnife, TrendUp } from '@phosphor-icons/react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/cn';
import { DART_UI_COPY } from '@/components/dart/dart-copy';
import { DART_COLORS, formatDartDecimal } from '@/components/dart/dart-tokens';
import { LiquidGlassBeaker } from '@/components/dart/LiquidGlassBeaker';
import { useLocale } from '@/lib/locale-context';
import { renderTitle } from '@/lib/render-title';
import type { HomeLanguage } from '@/lib/intl-languages';

function StepLogPreview({ language }: { language: HomeLanguage }) {
  const copy = DART_UI_COPY[language];
  return (
    <div
      aria-hidden="true"
      className="flex h-[132px] flex-col justify-between rounded-[20px] border border-white/10 bg-[#142822] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      {/* Mini ScanOverlayModeTiles (dark glass pill from Flutter scanner) */}
      <div className="grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-[#0F1F1A]/80 p-1">
        <span className="inline-flex items-center justify-center gap-1 rounded-full bg-white py-1 text-[10.5px] font-bold text-[#0F1F1A]">
          <ForkKnife size={11} weight="bold" />
          <span className="truncate">{copy.scanModeFood}</span>
        </span>
        <span className="inline-flex items-center justify-center gap-1 rounded-full py-1 text-[10.5px] font-medium text-white/75">
          <Barcode size={11} weight="bold" />
          <span className="truncate">{copy.scanModeBarcode}</span>
        </span>
        <span className="inline-flex items-center justify-center gap-1 rounded-full py-1 text-[10.5px] font-medium text-white/75">
          <FileText size={11} weight="bold" />
          <span className="truncate">{copy.scanModeLabelShort}</span>
        </span>
      </div>

      {/* Mini MealActivityCard row */}
      <div className="flex items-center justify-between gap-2 rounded-[14px] border border-[#29B6A1]/20 bg-[#1C2B26] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#29B6A1]/15 text-[#29B6A1]">
            <Camera size={14} weight="bold" />
          </span>
          <span className="truncate text-[12px] font-semibold text-[#F8F5F0]">
            {copy.dishShort}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1 tabular-nums">
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] font-bold text-[#F8F5F0]">
            595 kcal
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[10.5px] font-bold"
            style={{ backgroundColor: 'rgba(255,107,53,0.2)', color: DART_COLORS.proteinInkDark }}
          >
            64g P
          </span>
        </div>
      </div>
    </div>
  );
}

function StepAdaptPreview({ language }: { language: HomeLanguage }) {
  const copy = DART_UI_COPY[language];
  const bars = [
    { h: 66, over: 0, later: false },
    { h: 66, over: 0, later: false },
    { h: 66, over: 24, later: false },
    { h: 58, over: 0, later: true },
    { h: 58, over: 0, later: true },
    { h: 58, over: 0, later: true },
    { h: 58, over: 0, later: true },
  ];

  return (
    <div
      aria-hidden="true"
      className="flex h-[132px] flex-col justify-between rounded-[20px] border border-white/10 bg-[#142822] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 font-semibold text-[#8FD3B8]">
          <TrendUp size={13} weight="bold" />
          <span>{copy.weekBalance}</span>
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#29B6A1]/15 px-2 py-0.5 font-bold text-[#4FD1BE] tabular-nums">
          -85 kcal/{copy.perDayShort}
        </span>
      </div>

      <div className="relative h-[68px]">
        <div
          className="absolute inset-x-0 border-t border-dashed border-white/25"
          style={{ bottom: '66%' }}
        />
        <div className="absolute inset-0 grid grid-cols-7 items-end gap-1.5">
          {bars.map((bar, idx) => (
            <div key={idx} className="flex h-full flex-col justify-end">
              {bar.over > 0 && (
                <span
                  className="w-full rounded-t-[4px]"
                  style={{ height: `${bar.over}%`, backgroundColor: DART_COLORS.protein }}
                />
              )}
              <span
                className={cn(
                  'w-full',
                  bar.over > 0 ? 'rounded-b-[4px]' : 'rounded-[4px]',
                  bar.later ? 'bg-[#29B6A1]/35' : 'bg-[#29B6A1]'
                )}
                style={{ height: `${bar.h}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepAchievePreview({ language }: { language: HomeLanguage }) {
  const copy = DART_UI_COPY[language];
  return (
    <div
      aria-hidden="true"
      className="flex h-[132px] items-center justify-between gap-3 rounded-[20px] border border-white/10 bg-[#142822] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="min-w-0 flex-1">
        <span className="text-[11px] font-semibold text-[#A3B0AB]">{copy.goalProgressTitle}</span>
        <div className="mt-1 flex items-baseline gap-0.5">
          <span className="font-display text-[24px] font-bold leading-none text-[#F8F5F0] tabular-nums">
            {formatDartDecimal(78.4, language, 1)}
          </span>
          <span className="text-[13px] font-semibold text-[#7DD3C0] tabular-nums">%</span>
        </div>

        {/* Mini WaveRibbon + WavePuck */}
        <svg viewBox="0 0 180 28" className="mt-2 h-6 w-full overflow-visible">
          <path
            d="M 4 14 C 38 24, 72 4, 108 14 C 136 22, 158 8, 176 14"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 4 14 C 38 24, 72 4, 108 14 C 122 18, 134 16, 142 14"
            fill="none"
            stroke="#29B6A1"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="142" cy="14" r="8" fill="#29B6A1" fillOpacity={0.25} className="dart-puck-pulse" />
          <circle cx="142" cy="14" r="4.5" fill="#7DD3C0" />
        </svg>
      </div>

      {/* Mini Dark-Forest Liquid Glass Beaker */}
      <LiquidGlassBeaker
        percent={0.78}
        fillColor={DART_COLORS.carbs}
        size={62}
        theme="dark"
        waveDelaySec={0.6}
      />
    </div>
  );
}

export function HowItWorks() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const { language, t } = useLocale();

  const previews = [
    <StepLogPreview key="log" language={language} />,
    <StepAdaptPreview key="adapt" language={language} />,
    <StepAchievePreview key="achieve" language={language} />,
  ];

  return (
    <section
      ref={ref}
      id="how-it-works"
      data-inview={isInView}
      className="on-dark section-padding relative overflow-hidden bg-[linear-gradient(180deg,#0F1F1A_0%,#153329_100%)] text-white"
    >
      {/* Subtle top botanical light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(41,182,161,0.16)_0%,transparent_70%)]"
      />

      <div className="container relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-12 max-w-2xl md:mb-16">
          <h2 className="section-title text-white">{renderTitle(t.howItWorks.title)}</h2>
          <p className="section-subtitle text-white/75">{t.howItWorks.subtitle}</p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {t.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="group relative flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-[#29B6A1]/35 hover:bg-white/[0.05] sm:p-6"
            >
              <div>
                <div className="mb-5">{previews[index]}</div>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold tracking-wider text-energy-lime tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-white/75 md:text-[15px]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
