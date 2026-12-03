/**
 * Reference values behind the public water intake page. All are adequate intakes of TOTAL water
 * (drinking water, other drinks and the water in food), not a target for drinks alone. Each
 * source was opened on 2026-12-03:
 *
 * - EFSA: 2.0 L a day for women and 2.5 L for men aged 18 and over; 2.3 L in pregnancy and 2.7 L
 *   in lactation. EFSA, Summary of Dietary Reference Values, Table 3 (values from the 2010
 *   Scientific Opinion on Dietary Reference Values for water, EFSA Journal 8(3):1459); footnote:
 *   "includes water from beverages of all kind, including drinking and mineral water, and from
 *   food moisture". The 2010 EFSA press release repeats "2.0 litres ... women and 2.5 litres for
 *   men".
 * - US National Academies (2004): about 2.7 L for women and 3.7 L for men of total water, "about
 *   80 percent" from drinking water and beverages and 20 percent from food; for healthy,
 *   sedentary people in temperate climates (National Academies news release on the report).
 *
 * Not used, because no opened source states them: an EFSA split between drinks and food, the
 * National Academies' values for pregnancy and breastfeeding, any ml-per-kg rule, any exercise
 * add-on.
 */
export type WaterGroup = 'woman' | 'man' | 'pregnant' | 'breastfeeding';
export type WaterReference = 'both' | 'efsa' | 'nam';

export const WATER_GROUPS: readonly WaterGroup[] = ['woman', 'man', 'pregnant', 'breastfeeding'];
export const WATER_REFERENCES: readonly WaterReference[] = ['both', 'efsa', 'nam'];

/** EFSA adequate intake of total water, litres a day. */
export const EFSA_TOTAL_WATER_L: Record<WaterGroup, number> = { woman: 2.0, man: 2.5, pregnant: 2.3, breastfeeding: 2.7 };

/** National Academies adequate intake of total water, litres a day; null where this page has no opened source. */
export const NAM_TOTAL_WATER_L: Record<WaterGroup, number | null> = { woman: 2.7, man: 3.7, pregnant: null, breastfeeding: null };

/** "About 80 percent of people's total water comes from drinking water and beverages." */
export const NAM_DRINKS_SHARE = 0.8;

/** Size of one glass on the page. */
export const GLASS_ML = 250;

export interface WaterResult {
  group: WaterGroup;
  efsa: { totalL: number };
  nam: { totalL: number; drinksShare: number; drinksL: number; drinksGlasses: number } | null;
}

export function isWaterGroup(value: string): value is WaterGroup {
  return WATER_GROUPS.some((group) => group === value);
}

/** Litres to the nearest tenth, as the sources print them. */
const toTenth = (value: number) => Math.round(value * 10) / 10;

export function calculateWater(group: WaterGroup): WaterResult | null {
  if (!isWaterGroup(group)) return null;
  const namTotal = NAM_TOTAL_WATER_L[group];
  const drinksMl = namTotal === null ? 0 : namTotal * NAM_DRINKS_SHARE * 1000;
  return {
    group,
    efsa: { totalL: EFSA_TOTAL_WATER_L[group] },
    nam:
      namTotal === null
        ? null
        : {
            totalL: namTotal,
            drinksShare: NAM_DRINKS_SHARE,
            drinksL: toTenth(drinksMl / 1000),
            drinksGlasses: Math.round(drinksMl / GLASS_ML),
          },
  };
}
