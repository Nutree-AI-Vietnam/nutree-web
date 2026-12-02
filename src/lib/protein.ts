/**
 * Arithmetic behind the public protein calculator. Each reference is one the page shows with its
 * source (all opened on 2026-12-02):
 *
 * - General adults: 0.83 g per kg of body weight a day, the "safe level of intake" of the joint
 *   FAO/WHO/UNU expert consultation (WHO Technical Report Series 935, 2007,
 *   https://iris.who.int/handle/10665/43411). The US RDA of 0.8 g/kg is quoted in the ISSN paper.
 * - Adults over 65: at least 1.0–1.2 g/kg a day, and at least 1.2 g/kg for those who exercise
 *   (PROT-AGE Study Group, Bauer et al. 2013, doi:10.1016/j.jamda.2013.05.021).
 * - Exercising to build or keep muscle: 1.4–2.0 g/kg a day, in doses of 0.25 g/kg or 20–40 g per
 *   meal spread every 3–4 hours (ISSN position stand, Jäger et al. 2017,
 *   doi:10.1186/s12970-017-0177-8).
 */
export type ProteinProfile = 'general' | 'older' | 'active';

export const PROTEIN_PER_KG: Record<ProteinProfile, { low: number; high: number }> = {
  general: { low: 0.83, high: 0.83 },
  older: { low: 1.0, high: 1.2 },
  active: { low: 1.4, high: 2.0 },
};

/** Per-meal dose from the ISSN position stand: 0.25 g/kg, or an absolute 20–40 g. */
export const MEAL_DOSE = { perKg: 0.25, absoluteLow: 20, absoluteHigh: 40 } as const;

/** The references describe adults; outside these ranges the calculator shows no result. */
export const PROTEIN_LIMITS = { weightKg: { min: 35, max: 250 } } as const;

export interface ProteinInput {
  weightKg: number;
  profile: ProteinProfile;
}

export interface ProteinResult {
  perKgLow: number;
  perKgHigh: number;
  /** Grams a day, rounded to the nearest gram. */
  gramsLow: number;
  gramsHigh: number;
  /** Grams in one meal at 0.25 g/kg; only for people who exercise, as the ISSN dose is for them. */
  perMeal: number | null;
}

export { poundsToKg } from './units';

export function isValidInput(input: ProteinInput): boolean {
  const { min, max } = PROTEIN_LIMITS.weightKg;
  return Number.isFinite(input.weightKg) && input.weightKg >= min && input.weightKg <= max;
}

export function calculateProtein(input: ProteinInput): ProteinResult | null {
  if (!isValidInput(input)) return null;
  const { low, high } = PROTEIN_PER_KG[input.profile];
  return {
    perKgLow: low,
    perKgHigh: high,
    gramsLow: Math.round(input.weightKg * low),
    gramsHigh: Math.round(input.weightKg * high),
    perMeal: input.profile === 'active' ? Math.round(input.weightKg * MEAL_DOSE.perKg) : null,
  };
}
