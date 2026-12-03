/**
 * Arithmetic behind the waist-to-height ratio calculator. The bands and the message are NICE's
 * (opened on 2026-12-03): NICE guideline NG246, "Overweight and obesity management" (published
 * 14 January 2025, updated 8 January 2026), section "Identifying and assessing overweight, obesity
 * and central adiposity":
 *
 * - 1.9.14: healthy central adiposity 0.4 to 0.49; increased 0.5 to 0.59; high 0.6 or more. "These
 *   classifications can be used for people with a BMI under 35 kg/m² of both sexes and all
 *   ethnicities, including adults with high muscle mass."
 * - 1.9.15: explain that they should try and keep their waist to less than half their height (a
 *   ratio of under 0.5).
 * - Box 1: waist and height in the same units, divide waist by height; NICE's own worked examples
 *   (38 in ÷ 67 in, 96.5 cm ÷ 170 cm) are both given as 0.57, so the ratio is rounded to two
 *   decimals, as here. Bands are read on that rounded value.
 * NICE gives no band below 0.4, so none is shown there.
 */
export type WaistToHeightBand = 'below' | 'healthy' | 'increased' | 'high';

export const WAIST_TO_HEIGHT_LIMITS = {
  waistCm: { min: 40, max: 250 },
  heightCm: { min: 120, max: 230 },
} as const;

export interface WaistToHeightResult {
  /** Waist ÷ height, rounded to two decimals. */
  ratio: number;
  band: WaistToHeightBand;
  /** Half of the height, in cm: NICE's "keep your waist to less than half your height". */
  halfHeightCm: number;
}

function inRange(value: number, { min, max }: { min: number; max: number }): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

export function waistToHeightBand(ratio: number): WaistToHeightBand {
  if (ratio < 0.4) return 'below';
  if (ratio < 0.5) return 'healthy';
  if (ratio < 0.6) return 'increased';
  return 'high';
}

export function calculateWaistToHeight(input: { waistCm: number; heightCm: number }): WaistToHeightResult | null {
  if (!inRange(input.waistCm, WAIST_TO_HEIGHT_LIMITS.waistCm) || !inRange(input.heightCm, WAIST_TO_HEIGHT_LIMITS.heightCm)) {
    return null;
  }
  const ratio = Math.round((input.waistCm / input.heightCm) * 100) / 100;
  return { ratio, band: waistToHeightBand(ratio), halfHeightCm: input.heightCm / 2 };
}
