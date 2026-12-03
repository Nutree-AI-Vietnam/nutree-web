import { ASIAN_ACTION_POINTS, BMI_LIMITS, calculateBmi } from './bmi';
import { KG_PER_POUND } from './units';

/**
 * Arithmetic behind the healthy weight range calculator. Sources opened on 2026-12-03:
 *
 * - The health reference is the weight range at BMI 18.5–24.9 for the height, from `calculateBmi`
 *   (`bmi.ts`): the WHO "normal range" of 18.50–24.99 (WHO Technical Report Series 894, Table 2.1,
 *   iris.who.int/handle/10665/42330). For Asian populations the page also gives the weight at
 *   BMI 23.0, the first of the public-health action points identified by the 2004 WHO expert
 *   consultation (Lancet 363:157–163, PMID 14726171). The cut-offs are not redefined here.
 * - The four classic formulas, each of the form weight = intercept + slope × (height − 60 in), as
 *   tabulated by Peterson CM et al. (2016), Am J Clin Nutr 103(5):1197–1203, PMC4841935:
 *     Devine 1974   men 50.0 kg + 2.3 kg/in       women 45.5 kg + 2.3 kg/in
 *     Robinson 1983 men 52 kg + 1.9 kg/in          women 49 kg + 1.7 kg/in
 *     Miller 1983   men 56.2 kg + 1.41 kg/in       women 53.1 kg + 1.36 kg/in
 *     Hamwi 1964    men 106 lb + 6 lb/in           women 100 lb + 5 lb/in  (converted to kg here)
 *   They apply from a height of 60 inches (152.4 cm); below that the tool shows only the BMI range.
 *   Pai MP, Paloucek FP (2000), Ann Pharmacother 34(9):1066–1069, PMID 10981254, traces them to
 *   drug dosing and height-weight tables, not to health targets.
 */
export type Sex = 'female' | 'male';
export type ClassicFormula = 'devine' | 'robinson' | 'miller' | 'hamwi';

export const CLASSIC_FORMULAS: readonly ClassicFormula[] = ['devine', 'robinson', 'miller', 'hamwi'];
/** Height at which the classic formulas start: 5 feet. */
export const FORMULA_MIN_HEIGHT_CM = 152.4;
export const IDEAL_WEIGHT_LIMITS = { heightCm: BMI_LIMITS.heightCm } as const;

const INTERCEPT_SLOPE_KG: Record<Exclude<ClassicFormula, 'hamwi'>, Record<Sex, [number, number]>> = {
  devine: { male: [50, 2.3], female: [45.5, 2.3] },
  robinson: { male: [52, 1.9], female: [49, 1.7] },
  miller: { male: [56.2, 1.41], female: [53.1, 1.36] },
};
const HAMWI_LB: Record<Sex, [number, number]> = { male: [106, 6], female: [100, 5] };

export interface IdealWeightResult {
  /** Weight at BMI 18.5 and 24.9 for this height, kg to one decimal. */
  rangeLowKg: number;
  rangeHighKg: number;
  /** Weight at BMI 23.0, the first WHO action point for Asian populations, kg to one decimal. */
  asianPointKg: number;
  /** Null when the height is under 60 in, where the formulas do not apply. kg to one decimal. */
  formulas: Record<ClassicFormula, number> | null;
}

const toTenth = (value: number) => Math.round(value * 10) / 10;

export function isValidHeight(heightCm: number): boolean {
  return (
    Number.isFinite(heightCm) && heightCm >= IDEAL_WEIGHT_LIMITS.heightCm.min && heightCm <= IDEAL_WEIGHT_LIMITS.heightCm.max
  );
}

/** One classic formula in kg, unrounded. `heightCm` must be at least 152.4. */
export function classicFormulaKg(formula: ClassicFormula, sex: Sex, heightCm: number): number {
  const inchesOver = heightCm / 2.54 - 60;
  if (formula === 'hamwi') {
    const [intercept, slope] = HAMWI_LB[sex];
    return (intercept + slope * inchesOver) * KG_PER_POUND;
  }
  const [intercept, slope] = INTERCEPT_SLOPE_KG[formula][sex];
  return intercept + slope * inchesOver;
}

export function calculateIdealWeight(input: { sex: Sex; heightCm: number }): IdealWeightResult | null {
  if (!isValidHeight(input.heightCm) || (input.sex !== 'male' && input.sex !== 'female')) return null;
  // The BMI range depends on height only; age and weight are placeholders inside the BMI tool's limits.
  const bmi = calculateBmi({ age: 30, heightCm: input.heightCm, weightKg: 60 });
  if (!bmi) return null;
  const squared = (input.heightCm / 100) ** 2;
  const formulas =
    input.heightCm >= FORMULA_MIN_HEIGHT_CM
      ? (Object.fromEntries(
          CLASSIC_FORMULAS.map((formula) => [formula, toTenth(classicFormulaKg(formula, input.sex, input.heightCm))]),
        ) as Record<ClassicFormula, number>)
      : null;
  return {
    rangeLowKg: bmi.healthyLowKg,
    rangeHighKg: bmi.healthyHighKg,
    asianPointKg: toTenth(ASIAN_ACTION_POINTS[0] * squared),
    formulas,
  };
}
