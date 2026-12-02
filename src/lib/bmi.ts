/**
 * Arithmetic behind the public BMI calculator. Every threshold is one the page also shows with
 * its source (all opened on 2026-12-02):
 *
 * - WHO adult categories: WHO Technical Report Series 894 (2000), Table 2.1: underweight < 18.50,
 *   normal 18.50–24.99, pre-obese 25.00–29.99, obese class I 30.00–34.99, class II 35.00–39.99,
 *   class III ≥ 40.00. https://iris.who.int/handle/10665/42330
 * - Asian populations: the 2004 WHO expert consultation kept those cut-offs as the international
 *   classification and identified extra public-health action points at 23.0, 27.5, 32.5 and
 *   37.5 kg/m² (Lancet 363:157–163, doi:10.1016/S0140-6736(03)15268-3).
 * - Japan: Japan Society for the Study of Obesity (JASSO), as published by the Ministry of Health,
 *   Labour and Welfare (kennet.mhlw.go.jp): < 18.5 low weight, 18.5–<25 normal, obesity class 1
 *   25–<30, class 2 30–<35, class 3 35–<40, class 4 ≥ 40; ≥ 35 is 高度肥満.
 * - China: WS/T 428-2013 as quoted in the National Health Commission's 居民体重管理核心知识
 *   (2024): < 18.5 underweight, 18.5–<24.0 normal, 24.0–<28.0 overweight, ≥ 28.0 obese.
 */
export type BmiCategory = 'underweight' | 'normal' | 'overweight' | 'obese1' | 'obese2' | 'obese3';
export type JapanCategory = 'low' | 'normal' | 'obese1' | 'obese2' | 'obese3' | 'obese4';
export type ChinaCategory = 'low' | 'normal' | 'overweight' | 'obese';

/** WHO action points for Asian populations, in kg/m². */
export const ASIAN_ACTION_POINTS = [23, 27.5, 32.5, 37.5] as const;

/** BMI is defined here for adults only; outside these ranges the calculator shows no result. */
export const BMI_LIMITS = {
  age: { min: 18, max: 100 },
  heightCm: { min: 120, max: 230 },
  weightKg: { min: 30, max: 300 },
} as const;

export interface BmiInput {
  age: number;
  heightCm: number;
  weightKg: number;
}

export interface BmiResult {
  /** Rounded to one decimal; the categories below are decided on this value. */
  bmi: number;
  who: BmiCategory;
  /** Highest WHO action point for Asian populations the BMI has reached, if any. */
  asianPoint: (typeof ASIAN_ACTION_POINTS)[number] | null;
  japan: JapanCategory;
  china: ChinaCategory;
  /** Weight range at BMI 18.5–24.9 for this height, in kg, to one decimal. */
  healthyLowKg: number;
  healthyHighKg: number;
}

export { inchesToCm, poundsToKg } from './units';

function inRange(value: number, { min, max }: { min: number; max: number }): boolean {
  return Number.isFinite(value) && value >= min && value <= max;
}

export function isValidInput(input: BmiInput): boolean {
  return (
    inRange(input.age, BMI_LIMITS.age) &&
    inRange(input.heightCm, BMI_LIMITS.heightCm) &&
    inRange(input.weightKg, BMI_LIMITS.weightKg)
  );
}

export function bodyMassIndex(weightKg: number, heightCm: number): number {
  const metres = heightCm / 100;
  return weightKg / (metres * metres);
}

export function whoCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'overweight';
  if (bmi < 35) return 'obese1';
  if (bmi < 40) return 'obese2';
  return 'obese3';
}

export function japanCategory(bmi: number): JapanCategory {
  if (bmi < 18.5) return 'low';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'obese1';
  if (bmi < 35) return 'obese2';
  if (bmi < 40) return 'obese3';
  return 'obese4';
}

export function chinaCategory(bmi: number): ChinaCategory {
  if (bmi < 18.5) return 'low';
  if (bmi < 24) return 'normal';
  if (bmi < 28) return 'overweight';
  return 'obese';
}

export function asianActionPoint(bmi: number): BmiResult['asianPoint'] {
  const reached = ASIAN_ACTION_POINTS.filter((point) => bmi >= point);
  return reached.length > 0 ? reached[reached.length - 1] : null;
}

const toTenth = (value: number) => Math.round(value * 10) / 10;

export function calculateBmi(input: BmiInput): BmiResult | null {
  if (!isValidInput(input)) return null;
  const bmi = toTenth(bodyMassIndex(input.weightKg, input.heightCm));
  const squared = (input.heightCm / 100) ** 2;
  return {
    bmi,
    who: whoCategory(bmi),
    asianPoint: asianActionPoint(bmi),
    japan: japanCategory(bmi),
    china: chinaCategory(bmi),
    healthyLowKg: toTenth(18.5 * squared),
    healthyHighKg: toTenth(24.9 * squared),
  };
}
