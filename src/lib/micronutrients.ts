/**
 * Daily micronutrient targets the Nutree app shows.
 *
 * The home card uses iron, fiber, potassium, sodium (a maximum) and added sugar (a maximum).
 * The app also sets a goal for the other vitamins and minerals below. Values are the 2016
 * Vietnamese recommended intakes, copied from the same bands the app uses
 * (`vn_nutrient_tables` in the nutrition service). The book was opened on 2026-12-08:
 * Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, NXB Y học,
 * issued with Quyết định 2615/QĐ-BYT (16 June 2016).
 *
 * Checked against that book on the same day:
 * - Fiber, table 15. Boys 12–14 are printed as 29–31 g; 31 g is the figure used here.
 * - Iron, table 19, the 15% absorption column (more than 90 g of meat or fish a day, or more
 *   than 75 mg of vitamin C). Vegetarian and vegan diets use the 10% column. Girls 12–14 use
 *   the menstruating row.
 * - Zinc, table 20, the moderate-absorption column.
 * - Potassium, appendix 7, the adequate-intake column, not the dietary goal above 3,510 mg.
 * - Sodium, appendix 7, the dietary goal under 2,000 mg (5 g of salt) from age 12.
 * - Added sugar is a fixed 25 g. Section 4.3 quotes WHO: free sugars under 10% of energy, and
 *   under 5% as a further reduction. Five percent of 2,000 kcal is 25 g. The figure is not
 *   scaled to a person's own calories.
 *
 * The five home-card amounts are then rounded to a whole number, which is how that card draws
 * them. Iron for men aged 20–49 is 7.9 mg in the table and 8 mg on the card.
 */

export type Sex = 'female' | 'male';
export type IronDiet = 'mixed' | 'plant';

export const MICRONUTRIENT_AGE = { min: 12, max: 120 } as const;

/** Under 2,000 mg of sodium a day from age 12 (appendix 7). */
export const SODIUM_LIMIT_MG = 2000;
/** Fixed added-sugar maximum. Five percent of 2,000 kcal. */
export const ADDED_SUGAR_LIMIT_G = 25;

export const NUTRIENT_IDS = [
  'iron',
  'fiber',
  'potassium',
  'sodium',
  'added-sugar',
  'vitamin-a',
  'vitamin-c',
  'vitamin-d',
  'vitamin-e',
  'vitamin-k',
  'thiamin',
  'riboflavin',
  'niacin',
  'vitamin-b6',
  'folate',
  'vitamin-b12',
  'calcium',
  'magnesium',
  'phosphorus',
  'zinc',
  'selenium',
] as const;

export type NutrientId = (typeof NUTRIENT_IDS)[number];

export type NutrientGroup = 'highlight' | 'vitamin' | 'mineral';
export type NutrientRole = 'goal' | 'limit';

/** `(oldest age in the band, male, female)`. The last row has no upper age. */
type AgeRow = readonly [number | null, number, number];
type AgeTable = readonly AgeRow[];

const VITAMIN_A_MCG_RAE: AgeTable = [
  [14, 800, 700],
  [17, 900, 650],
  [29, 850, 650],
  [49, 900, 700],
  [69, 850, 700],
  [null, 800, 650],
];
const VITAMIN_D_MCG: AgeTable = [
  [49, 15, 15],
  [null, 20, 20],
];
const VITAMIN_E_MG: AgeTable = [
  [17, 7.5, 6],
  [null, 6.5, 6],
];
const VITAMIN_K_MCG: AgeTable = [
  [14, 150, 150],
  [17, 160, 160],
  [null, 150, 150],
];
const VITAMIN_C_MG: AgeTable = [
  [14, 95, 95],
  [null, 100, 100],
];
const THIAMIN_MG: AgeTable = [
  [14, 1.4, 1.3],
  [19, 1.4, 1.2],
  [29, 1.3, 1.1],
  [69, 1.2, 1],
  [null, 1.1, 1],
];
const RIBOFLAVIN_MG: AgeTable = [
  [14, 1.6, 1.4],
  [19, 1.7, 1.4],
  [29, 1.5, 1.2],
  [69, 1.4, 1.2],
  [null, 1.3, 1.1],
];
const NIACIN_MG_NE: AgeTable = [
  [14, 12, 12],
  [null, 16, 14],
];
const VITAMIN_B6_MG: AgeTable = [
  [14, 1.2, 1.1],
  [19, 1.3, 1.2],
  [49, 1.3, 1.3],
  [null, 1.7, 1.5],
];
const FOLATE_MCG_DFE: AgeTable = [
  [19, 300, 400],
  [null, 400, 400],
];
const VITAMIN_B12_MCG: AgeTable = [[null, 2.4, 2.4]];
const CALCIUM_MG: AgeTable = [
  [19, 1000, 1000],
  [49, 800, 800],
  [69, 800, 900],
  [null, 1000, 1000],
];
const PHOSPHORUS_MG: AgeTable = [
  [19, 1250, 1250],
  [null, 700, 700],
];
const MAGNESIUM_MG: AgeTable = [
  [14, 290, 280],
  [19, 350, 300],
  [29, 340, 270],
  [49, 370, 290],
  [69, 350, 290],
  [null, 320, 260],
];
const POTASSIUM_MG: AgeTable = [
  [14, 2400, 2200],
  [19, 2800, 2100],
  [null, 2500, 2000],
];
/** Table 19, 15% absorption. Girls 12–14 use the menstruating row (21.8 mg). */
const IRON_MG: AgeTable = [
  [14, 10.2, 21.8],
  [19, 11.6, 19.8],
  [49, 7.9, 17.4],
  [69, 7.9, 6.7],
  [null, 7.3, 6.3],
];
/** Table 19, 10% absorption, for vegetarian and vegan diets. */
const IRON_PLANT_MG: AgeTable = [
  [14, 15.3, 32.6],
  [19, 17.5, 29.7],
  [49, 11.9, 26.1],
  [69, 11.9, 10],
  [null, 11, 9.4],
];
/** Table 20, moderate absorption. */
const ZINC_MG: AgeTable = [
  [14, 9, 8],
  [69, 10, 8],
  [null, 9, 7],
];
const SELENIUM_MCG: AgeTable = [
  [19, 32, 26],
  [69, 34, 26],
  [null, 33, 25],
];
/** Table 15. Boys 12–14 are printed as 29–31 g; 31 g is used. */
const FIBER_G: AgeTable = [
  [14, 31, 26],
  [19, 38, 26],
  [49, 38, 25],
  [null, 30, 21],
];

interface NutrientSpec {
  id: NutrientId;
  group: NutrientGroup;
  role: NutrientRole;
  unit: string;
  /** Absent when the amount is a fixed limit rather than an age-and-sex row. */
  table?: AgeTable;
  plantTable?: AgeTable;
  fixed?: number;
}

export const NUTRIENT_SPECS: readonly NutrientSpec[] = [
  { id: 'iron', group: 'highlight', role: 'goal', unit: 'mg', table: IRON_MG, plantTable: IRON_PLANT_MG },
  { id: 'fiber', group: 'highlight', role: 'goal', unit: 'g', table: FIBER_G },
  { id: 'potassium', group: 'highlight', role: 'goal', unit: 'mg', table: POTASSIUM_MG },
  { id: 'sodium', group: 'highlight', role: 'limit', unit: 'mg', fixed: SODIUM_LIMIT_MG },
  { id: 'added-sugar', group: 'highlight', role: 'limit', unit: 'g', fixed: ADDED_SUGAR_LIMIT_G },
  { id: 'vitamin-a', group: 'vitamin', role: 'goal', unit: 'mcg RAE', table: VITAMIN_A_MCG_RAE },
  { id: 'vitamin-c', group: 'vitamin', role: 'goal', unit: 'mg', table: VITAMIN_C_MG },
  { id: 'vitamin-d', group: 'vitamin', role: 'goal', unit: 'mcg', table: VITAMIN_D_MCG },
  { id: 'vitamin-e', group: 'vitamin', role: 'goal', unit: 'mg', table: VITAMIN_E_MG },
  { id: 'vitamin-k', group: 'vitamin', role: 'goal', unit: 'mcg', table: VITAMIN_K_MCG },
  { id: 'thiamin', group: 'vitamin', role: 'goal', unit: 'mg', table: THIAMIN_MG },
  { id: 'riboflavin', group: 'vitamin', role: 'goal', unit: 'mg', table: RIBOFLAVIN_MG },
  { id: 'niacin', group: 'vitamin', role: 'goal', unit: 'mg NE', table: NIACIN_MG_NE },
  { id: 'vitamin-b6', group: 'vitamin', role: 'goal', unit: 'mg', table: VITAMIN_B6_MG },
  { id: 'folate', group: 'vitamin', role: 'goal', unit: 'mcg DFE', table: FOLATE_MCG_DFE },
  { id: 'vitamin-b12', group: 'vitamin', role: 'goal', unit: 'mcg', table: VITAMIN_B12_MCG },
  { id: 'calcium', group: 'mineral', role: 'goal', unit: 'mg', table: CALCIUM_MG },
  { id: 'magnesium', group: 'mineral', role: 'goal', unit: 'mg', table: MAGNESIUM_MG },
  { id: 'phosphorus', group: 'mineral', role: 'goal', unit: 'mg', table: PHOSPHORUS_MG },
  { id: 'zinc', group: 'mineral', role: 'goal', unit: 'mg', table: ZINC_MG },
  { id: 'selenium', group: 'mineral', role: 'goal', unit: 'mcg', table: SELENIUM_MCG },
];

const HOME_CARD_IDS = new Set<NutrientId>(['iron', 'fiber', 'potassium', 'sodium', 'added-sugar']);

export interface MicronutrientInput {
  sex: Sex;
  /** Whole years. */
  age: number;
  diet: IronDiet;
}

export interface NutrientResult {
  id: NutrientId;
  group: NutrientGroup;
  role: NutrientRole;
  unit: string;
  /** The table value, before the home card rounds it. */
  amount: number;
  /** Whole number on the five home-card nutrients; the table value otherwise. */
  display: number;
}

function lookup(table: AgeTable, age: number, male: boolean): number {
  for (const [oldest, maleValue, femaleValue] of table) {
    if (oldest === null || age <= oldest) return male ? maleValue : femaleValue;
  }
  throw new Error('age table has no open-ended last row');
}

/** Whole-number rounding used by the app's home card (`num.round()`). */
export function homeCardAmount(amount: number): number {
  return Math.round(amount);
}

export function isValidMicronutrientInput(input: MicronutrientInput): boolean {
  const { min, max } = MICRONUTRIENT_AGE;
  return (
    (input.sex === 'female' || input.sex === 'male') &&
    (input.diet === 'mixed' || input.diet === 'plant') &&
    Number.isInteger(input.age) &&
    input.age >= min &&
    input.age <= max
  );
}

export function calculateMicronutrients(input: MicronutrientInput): NutrientResult[] | null {
  if (!isValidMicronutrientInput(input)) return null;
  const male = input.sex === 'male';
  return NUTRIENT_SPECS.map((spec) => {
    const table = input.diet === 'plant' && spec.plantTable ? spec.plantTable : spec.table;
    const amount = table ? lookup(table, input.age, male) : spec.fixed;
    if (amount === undefined) throw new Error(`no amount for ${spec.id}`);
    return {
      id: spec.id,
      group: spec.group,
      role: spec.role,
      unit: spec.unit,
      amount,
      display: HOME_CARD_IDS.has(spec.id) ? homeCardAmount(amount) : amount,
    };
  });
}
