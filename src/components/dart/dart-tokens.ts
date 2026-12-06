/**
 * Canonical design tokens ported directly from Nutree's Flutter app:
 * - lib/core/theme/tokens/brand_colors.dart
 * - lib/core/theme/tokens/colors.dart
 * - lib/core/theme/tokens/shadows.dart
 * - lib/features/nutrition_tracking/presentation/widgets/macro_beaker_card/liquid_glass_beaker_config.dart
 */

export type DartSurfaceTheme = 'light' | 'dark';

export const DART_COLORS = {
  // Brand & Sakara Light / Forest Dark
  forestGreen: '#1A4739',
  forestDark: '#0F1F1A',
  charcoal: '#1C2B26',
  slate: '#3D4D47',
  emerald: '#2D8B70',
  teal: '#29B6A1',
  softMint: '#8FD3B8',

  // Sakara Light surfaces
  parchment: '#FAF9F6',
  surfaceLight: '#FFFFFF',
  surfaceDimLight: '#EDE8E3',
  borderLight: '#D8D3CE',
  borderSubtleLight: '#EDE8E3',
  darkSage: '#6B8F77',
  sageText: '#4F6F5A',
  nightSage: '#8FB79C',
  nightSageText: '#A2C3AD',

  // Text
  textPrimaryLight: '#2D2926',
  textSecondaryLight: '#5C5652',
  textTertiaryLight: '#6B655F',
  textPrimaryDark: '#F8F5F0',
  textSecondaryDark: '#B4BFBA',
  textTertiaryDark: '#A3B0AB',

  // Unified canonical Macro fills (same hex both modes)
  protein: '#FF6B35',
  carbs: '#29B6A1',
  fat: '#FFAA00',
  fiber: '#65A30D',
  caloriesLight: '#475569',
  caloriesDark: '#CBD5E1',
  water: '#3B82F6',

  // High-contrast macro inks on light white/parchment surfaces (>= 4.5:1)
  proteinInkLight: '#B83C0A',
  carbsInkLight: '#0F766E',
  fatInkLight: '#92400E',
  fiberInkLight: '#4D7C0F',

  // High-contrast macro inks on dark forest/charcoal surfaces
  proteinInkDark: '#FF8A5E',
  carbsInkDark: '#4FD1BE',
  fatInkDark: '#FFC247',

  // Fitness goal accents (BrandColors)
  cutRoseGold: '#B76E79',
  cutBronzeRed: '#CD7F6E',
  recompSage: '#6B8F77',
  recompSoftTeal: '#7DD3C0',
  bulkChampagne: '#C49A24',
  bulkOldGold: '#D4AF37',

  // Status
  success: '#10B981',
  successTextLight: '#047857',
  warning: '#F59E0B',
  warningTextLight: '#B45309',
  error: '#DC2626',

  // Beaker glass edge
  beakerGlassEdge: '#BDBDBD',
} as const;

export const DART_SHADOWS = {
  // AppShadows.cardShadow (warm parchment-tinted elevation)
  cardLight: '0 1px 3px rgba(45, 41, 38, 0.08), 0 4px 12px rgba(45, 41, 38, 0.06)',
  cardElevatedLight: '0 12px 32px -12px rgba(26, 71, 57, 0.16), 0 2px 6px rgba(45, 41, 38, 0.05)',
  cardDark: '0 12px 32px -8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
} as const;

/**
 * Exact port of LiquidGlassBeakerConfig.superellipsePath(Size, exponent: 2.4).
 * Generates a smooth closed SVG path in a 0..size coordinate box.
 */
export function buildSuperellipsePath(size: number, inset = 0, exponent = 2.4, segments = 64): string {
  const half = (size - inset * 2) / 2;
  if (half <= 0 || exponent <= 0) return '';

  const points: string[] = [];
  for (let i = 0; i < segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const x = inset + half + half * Math.sign(cosT) * Math.pow(Math.abs(cosT), 2 / exponent);
    const y = inset + half + half * Math.sign(sinT) * Math.pow(Math.abs(sinT), 2 / exponent);
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${points.join(' ')} Z`;
}

/**
 * Generates a seamless 2-wavelength SVG wave path matching _LiquidWavePainter's
 * dual-harmonic organic sine curve (primary wave + 25% secondary harmonic).
 * Shifting translateX from 0% to -50% loops seamlessly on the GPU compositor.
 */
export function buildWaveStripPath(
  width: number,
  height: number,
  amplitude: number,
  samples = 48
): string {
  const totalWidth = width * 2;
  const parts: string[] = [`M 0 ${height.toFixed(2)}`];

  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples; // 0..1 across 2 full cycles (0..4π)
    const x = t * totalWidth;
    const primary = Math.sin(t * Math.PI * 4) * amplitude;
    const secondary = Math.sin(t * Math.PI * 8 + 1.5) * (amplitude * 0.25);
    const y = amplitude * 1.4 + primary + secondary;
    parts.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
  }

  parts.push(`L ${totalWidth.toFixed(2)} ${height.toFixed(2)} Z`);
  return parts.join(' ');
}

/** Number locale for a site language: Simplified glyphs for zh, digits 0–9 for Burmese. */
function dartNumberLocale(lang: string): string {
  if (lang === 'zh') return 'zh-Hans';
  if (lang === 'my') return 'my-u-nu-latn';
  return lang;
}

export function formatDartNumber(value: number, lang: string): string {
  const locale = dartNumberLocale(lang);
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.round(value));
}

export function formatDartDecimal(value: number, lang: string, digits = 1): string {
  const locale = dartNumberLocale(lang);
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}
