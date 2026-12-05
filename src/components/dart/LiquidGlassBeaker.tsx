'use client';

import { useId, useMemo } from 'react';
import { cn } from '@/lib/cn';
import {
  buildSuperellipsePath,
  buildWaveStripPath,
  DART_COLORS,
  type DartSurfaceTheme,
} from './dart-tokens';

export interface LiquidGlassBeakerProps {
  /** 0..1 fill ratio (clamped visually). */
  percent: number;
  /** Canonical macro fill hex (e.g. #FF6B35, #29B6A1, #FFAA00, #475569). */
  fillColor: string;
  /** Diameter in CSS pixels. */
  size?: number;
  theme?: DartSurfaceTheme;
  /** Optional value chip rendered inside the glass vessel (_BeakerValueChip). */
  centerLabel?: string;
  centerSubLabel?: string;
  /** Text ink for the centered value chip. */
  inkColor?: string;
  /** Desyncs wave phase across sibling beakers so liquids look organic. */
  waveDelaySec?: number;
  className?: string;
}

const VIEWBOX = 100;

/**
 * React/SVG translation of Nutree's Flutter LiquidGlassBeaker:
 * - Superellipse clipPath (exponent 2.4, matching LiquidGlassBeakerConfig.calorieCurveExponent)
 * - Radial inner glass depth (light parchment-white vs dark charcoal tint)
 * - Seamless dual-harmonic animated liquid wave (CSS translateX on compositor, pauses on reduced motion)
 * - Top-left specular highlight pill + subtle inner rim refraction
 */
export function LiquidGlassBeaker({
  percent,
  fillColor,
  size = 76,
  theme = 'light',
  centerLabel,
  centerSubLabel,
  inkColor,
  waveDelaySec = 0,
  className,
}: LiquidGlassBeakerProps) {
  const uid = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(1, Number.isFinite(percent) ? percent : 0));
  const isDark = theme === 'dark';

  const clipPathD = useMemo(() => buildSuperellipsePath(VIEWBOX, 0, 2.4, 72), []);
  const rimPathD = useMemo(() => buildSuperellipsePath(VIEWBOX, 1, 2.4, 72), []);
  const wavePathD = useMemo(() => buildWaveStripPath(VIEWBOX, VIEWBOX + 24, 3.6, 56), []);

  // Liquid vertical shift: 0% fill sits at bottom (y = VIEWBOX), 100% fills to top (y = -4).
  const fillTranslateY = VIEWBOX - clamped * (VIEWBOX - 4) - 4;
  const fillOpacities = isDark ? [0.92, 0.96, 0.99] : [0.64, 0.82, 0.96];

  return (
    <div
      className={cn('relative inline-flex shrink-0 items-center justify-center select-none', className)}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
        width={size}
        height={size}
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`beaker-clip-${uid}`}>
            <path d={clipPathD} />
          </clipPath>

          {/* Base glass radial depth (exact port of _BeakerFill RadialGradient) */}
          <radialGradient
            id={`beaker-glass-${uid}`}
            cx={isDark ? '35%' : '50%'}
            cy={isDark ? '35%' : '50%'}
            r={isDark ? '85%' : '68%'}
          >
            {isDark ? (
              <>
                <stop offset="0%" stopColor={DART_COLORS.charcoal} stopOpacity={0.96} />
                <stop offset="62%" stopColor={DART_COLORS.forestDark} stopOpacity={0.98} />
                <stop offset="100%" stopColor={fillColor} stopOpacity={0.32} />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.98} />
                <stop offset="56%" stopColor={fillColor} stopOpacity={0.05} />
                <stop offset="100%" stopColor={DART_COLORS.beakerGlassEdge} stopOpacity={0.44} />
              </>
            )}
          </radialGradient>

          {/* Subtle macro tint wash inside glass */}
          <radialGradient id={`beaker-tint-${uid}`} cx="50%" cy="82%" r="72%">
            <stop offset="0%" stopColor={fillColor} stopOpacity={isDark ? 0.22 : 0.14} />
            <stop offset="100%" stopColor={fillColor} stopOpacity={0} />
          </radialGradient>

          {/* 3-stop vertical liquid depth gradient (LiquidGlassBeakerConfig.fillOpacities) */}
          <linearGradient id={`beaker-liquid-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillColor} stopOpacity={fillOpacities[0]} />
            <stop offset="50%" stopColor={fillColor} stopOpacity={fillOpacities[1]} />
            <stop offset="100%" stopColor={fillColor} stopOpacity={fillOpacities[2]} />
          </linearGradient>

          {/* Specular top-left glass reflection */}
          <linearGradient id={`beaker-glint-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? 0.16 : 0.68} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
        </defs>

        <g clipPath={`url(#beaker-clip-${uid})`}>
          {/* Empty glass base */}
          <rect x="0" y="0" width={VIEWBOX} height={VIEWBOX} fill={`url(#beaker-glass-${uid})`} />
          <rect x="0" y="0" width={VIEWBOX} height={VIEWBOX} fill={`url(#beaker-tint-${uid})`} />

          {/* Animated liquid level + dual-harmonic surface wave */}
          {clamped > 0.005 && (
            <g
              style={{
                transform: `translateY(${fillTranslateY.toFixed(2)}px)`,
                transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Back crest wave for depth */}
              <g
                className="dart-beaker-wave-back"
                style={{ animationDelay: `${waveDelaySec - 1.4}s` }}
              >
                <path d={wavePathD} fill={fillColor} fillOpacity={isDark ? 0.34 : 0.26} />
              </g>
              {/* Front main liquid body */}
              <g
                className="dart-beaker-wave"
                style={{ animationDelay: `${waveDelaySec}s` }}
              >
                <path d={wavePathD} fill={`url(#beaker-liquid-${uid})`} />
              </g>
            </g>
          )}

          {/* Top-left glass specular highlight pill */}
          <rect
            x="15"
            y={isDark ? '8' : '10'}
            width="29"
            height={isDark ? '9' : '13'}
            rx="6.5"
            fill={`url(#beaker-glint-${uid})`}
          />
        </g>

        {/* Glass vessel outer rim */}
        <path
          d={rimPathD}
          fill="none"
          stroke={isDark ? fillColor : DART_COLORS.forestGreen}
          strokeOpacity={isDark ? 0.45 : 0.12}
          strokeWidth={isDark ? 1.5 : 1.1}
        />
      </svg>

      {/* Optional centered opaque value chip (_BeakerValueChip) */}
      {centerLabel && (
        <div
          className={cn(
            'pointer-events-none absolute flex flex-col items-center justify-center rounded-xl px-2 py-1 text-center shadow-sm',
            isDark
              ? 'bg-[#1C2B26]/95 ring-1 ring-white/10'
              : 'bg-white/95 ring-1 ring-black/[0.05]'
          )}
        >
          <span
            className="text-[12px] font-bold leading-none tabular-nums"
            style={{ color: inkColor ?? (isDark ? DART_COLORS.textPrimaryDark : DART_COLORS.textPrimaryLight) }}
          >
            {centerLabel}
          </span>
          {centerSubLabel && (
            <span
              className={cn(
                'mt-0.5 text-[9px] font-medium leading-none tabular-nums',
                isDark ? 'text-[#A3B0AB]' : 'text-[#5C5652]'
              )}
            >
              {centerSubLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
