'use client';

import { useCallback, useId, useMemo, useRef, useState } from 'react';
import { TrendDown } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { AnimatedNumber } from './AnimatedNumber';
import { DART_UI_COPY } from './dart-copy';
import {
  DART_COLORS,
  DART_SHADOWS,
  formatDartDecimal,
  type DartSurfaceTheme,
} from './dart-tokens';

export interface WaveRibbonCardProps {
  language: HomeLanguage;
  /** Progress 0..1 along the goal journey wave. */
  progress?: number;
  consistencyPct?: number;
  targetWeightKg?: number;
  etaLabel?: string;
  theme?: DartSurfaceTheme;
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

const WAVE_START_X = 16;
const WAVE_SPAN_X = 288;
const WAVE_CENTER_Y = 22;
const WAVE_AMPLITUDE = 7.5;
const WAVE_CYCLES = 2.2;

function wavePoint(t: number): { x: number; y: number } {
  const x = WAVE_START_X + t * WAVE_SPAN_X;
  const y = WAVE_CENTER_Y + Math.sin(t * Math.PI * WAVE_CYCLES) * WAVE_AMPLITUDE;
  return { x, y };
}

function buildExactWavePath(segments = 48): string {
  const parts: string[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const { x, y } = wavePoint(i / segments);
    parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return parts.join(' ');
}

const EXACT_WAVE_PATH = buildExactWavePath(56);

/**
 * Direct React port of lib/features/progress/presentation/widgets/goal_milestone_bar/wave_ribbon_card.dart
 * + wave_puck.dart + wave_ribbon_gesture_handler.dart.
 * Supports smooth pointer scrubbing and keyboard control along the wave curve.
 */
export function WaveRibbonCard({
  language,
  progress = 0.64,
  consistencyPct = 86.4,
  targetWeightKg = 62,
  etaLabel = '28 Jun',
  theme = 'light',
  compact = false,
  interactive = true,
  className,
}: WaveRibbonCardProps) {
  const uid = useId().replace(/:/g, '');
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrubProgress, setScrubProgress] = useState(progress);
  const [dragging, setDragging] = useState(false);

  const copy = DART_UI_COPY[language];
  const isDark = theme === 'dark';
  const accent = isDark ? DART_COLORS.cutBronzeRed : DART_COLORS.cutRoseGold;

  const activeProgress = interactive ? scrubProgress : progress;
  const clamped = Math.max(0.08, Math.min(0.96, activeProgress));
  const { x: puckX, y: puckY } = useMemo(() => wavePoint(clamped), [clamped]);

  // Simulate realistic weight journey from targetWeightKg + 6.5 kg down to targetWeightKg
  const startWeightKg = targetWeightKg + 6.5;
  const currentWeightKg = startWeightKg - (startWeightKg - targetWeightKg) * clamped;

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const padRatio = WAVE_START_X / 320;
    const leftEdge = rect.left + rect.width * padRatio;
    const usable = rect.width * (WAVE_SPAN_X / 320);
    const raw = (clientX - leftEdge) / usable;
    setScrubProgress(Math.max(0.08, Math.min(0.96, raw)));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !dragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    if (dragging) setDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setScrubProgress((prev) => Math.min(0.96, prev + 0.05));
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setScrubProgress((prev) => Math.max(0.08, prev - 0.05));
    }
  };

  const handleQuickWeighIn = () => {
    if (!interactive) return;
    setScrubProgress((prev) => (prev >= 0.9 ? 0.42 : Math.min(0.94, prev + 0.08)));
  };

  return (
    <div
      className={cn(
        'rounded-[24px] border transition-colors duration-300',
        compact ? 'p-4' : 'p-5',
        isDark
          ? 'border-white/10 bg-[#1C2B26]/95 text-[#F8F5F0]'
          : 'border-[#6B8F77]/15 bg-white text-[#2D2926]',
        className
      )}
      style={{
        boxShadow: isDark ? DART_SHADOWS.cardDark : DART_SHADOWS.cardElevatedLight,
      }}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'font-display text-[13.5px] font-semibold',
            isDark ? 'text-[#F8F5F0]' : 'text-[#2D2926]'
          )}
        >
          {copy.goalProgressTitle}
        </span>

        <div className="flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
            style={{
              borderColor: `${accent}45`,
              backgroundColor: `${accent}16`,
              color: accent,
            }}
          >
            <TrendDown size={12} weight="bold" />
            {copy.goalCut}
          </span>
          {interactive ? (
            <button
              type="button"
              onClick={handleQuickWeighIn}
              className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold text-white transition-transform duration-150 hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
              style={{ backgroundColor: accent }}
            >
              {copy.weighInBtn}
            </button>
          ) : (
            <span
              className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
              style={{ backgroundColor: accent }}
            >
              {copy.weighInBtn}
            </span>
          )}
        </div>
      </div>

      {/* Main Percentage + Consistency */}
      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span
            className={cn(
              'font-display font-bold leading-none tracking-[-0.03em] tabular-nums',
              compact ? 'text-[26px]' : 'text-[30px]'
            )}
          >
            <AnimatedNumber value={clamped * 100} language={language} decimals={1} />
          </span>
          <span className="text-[14px] font-bold tabular-nums" style={{ color: accent }}>
            %
          </span>
        </div>
        <span
          className={cn(
            'text-[12px] font-medium tabular-nums',
            isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]'
          )}
        >
          {copy.consistencyLabel} {formatDartDecimal(consistencyPct, language, 1)}%
        </span>
      </div>

      {/* Interactive Organic Wave Ribbon + 3D Radial WavePuck */}
      <div
        ref={trackRef}
        role={interactive ? 'slider' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? copy.waveScrubHint : undefined}
        aria-valuemin={interactive ? 8 : undefined}
        aria-valuemax={interactive ? 96 : undefined}
        aria-valuenow={interactive ? Math.round(clamped * 100) : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={cn(
          'relative my-2 h-11 w-full select-none rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal',
          interactive && (dragging ? 'cursor-grabbing touch-none' : 'cursor-grab touch-none')
        )}
      >
        <svg viewBox="0 0 320 44" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id={`wave-ribbon-fill-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={accent} stopOpacity={0.35} />
              <stop offset="100%" stopColor={accent} stopOpacity={1} />
            </linearGradient>
            <radialGradient id={`wave-puck-grad-${uid}`} cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.8} />
              <stop offset="45%" stopColor={accent} />
              <stop offset="100%" stopColor="#6B2D38" />
            </radialGradient>
          </defs>

          {/* Inactive trailing ribbon */}
          <path
            d={EXACT_WAVE_PATH}
            fill="none"
            stroke={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(45,41,38,0.14)'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active filled progress segment clipped up to puckX */}
          <clipPath id={`wave-active-clip-${uid}`}>
            <rect x="0" y="0" width={puckX} height="44" />
          </clipPath>
          <path
            d={EXACT_WAVE_PATH}
            fill="none"
            stroke={`url(#wave-ribbon-fill-${uid})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath={`url(#wave-active-clip-${uid})`}
          />

          {/* Pulsing halo + 3D WavePuck riding dead-center on the exact curve */}
          <circle
            cx={puckX}
            cy={puckY}
            r={dragging ? 13 : 11}
            fill={accent}
            fillOpacity={dragging ? 0.34 : 0.22}
            className="dart-puck-pulse"
          />
          <circle
            cx={puckX}
            cy={puckY}
            r={dragging ? 7.5 : 6.5}
            fill={`url(#wave-puck-grad-${uid})`}
          />
          <circle cx={puckX - 2} cy={puckY - 2} r="1.8" fill="#FFFFFF" fillOpacity={0.8} />
        </svg>
      </div>

      {/* Footer Row */}
      <div className="flex items-center justify-between gap-2 text-[11.5px]">
        <span className={isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]'}>
          {copy.goalEtaPrefix}{' '}
          <strong className={isDark ? 'text-[#F8F5F0]' : 'text-[#2D2926]'}>{etaLabel}</strong>
        </span>
        <span className="font-semibold tabular-nums" style={{ color: accent }}>
          <AnimatedNumber value={currentWeightKg} language={language} decimals={1} /> →{' '}
          {targetWeightKg} kg
        </span>
      </div>
    </div>
  );
}
