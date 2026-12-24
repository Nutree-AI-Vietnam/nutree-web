import { calculateProtein, type ProteinProfile } from './protein';
import { KG_PER_POUND } from './units';

/** Body weights shown in the English protein reference table, matching the calculator’s rounding. */
export const PROTEIN_REFERENCE_WEIGHTS_KG = [50, 60, 70, 80, 90, 100] as const;

export interface ProteinReferenceRow {
  weightKg: number;
  general: string;
  older: string;
  active: string;
}

function gramsLabel(weightKg: number, profile: ProteinProfile): string {
  const result = calculateProtein({ weightKg, profile });
  if (!result) throw new Error(`protein reference weight out of range: ${weightKg}`);
  return result.gramsLow === result.gramsHigh ? `${result.gramsLow} g` : `${result.gramsLow}–${result.gramsHigh} g`;
}

/** Daily gram ranges from `calculateProtein`, rounded to the nearest gram. */
export function proteinReferenceRows(): ProteinReferenceRow[] {
  return PROTEIN_REFERENCE_WEIGHTS_KG.map((weightKg) => ({
    weightKg,
    general: gramsLabel(weightKg, 'general'),
    older: gramsLabel(weightKg, 'older'),
    active: gramsLabel(weightKg, 'active'),
  }));
}

/** Grams per pound, rounded to two decimals, from the same g/kg figures as the calculator. */
export function gramsPerPound(perKg: number): number {
  return Math.round(perKg * KG_PER_POUND * 100) / 100;
}
