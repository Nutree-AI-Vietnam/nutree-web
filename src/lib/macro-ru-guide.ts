import { calculateMacros, type MacroGoal } from './macro';
import { MACRO_RU } from './calculators/macro/ru';

/** Calorie levels shown on the Russian macro page. */
export const RU_MACRO_CALORIES = [1500, 1800, 2000, 2200, 2500] as const;

/** Form default weight, held constant so the table isolates calories and goal. */
export const RU_MACRO_WEIGHT_KG = 70;

export const RU_MACRO_GOALS: MacroGoal[] = ['maintain', 'lose', 'build'];

export interface RuMacroSplitRow {
  calories: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
}

export const RU_MACRO_GUIDE = {
  headingId: 'bju-by-calories',
  title: 'Таблица БЖУ по калорийности',
  intro:
    'Калькулятор БЖУ делит дневные калории на граммы белков, жиров и углеводов. Таблица ниже держит вес 70 кг, как в примере формы, и показывает эти граммы при 1500–2500 ккал для целей «Поддержание», «Похудеть» и «Набрать мышцы». Каждая ячейка взята из той же функции, что и калькулятор: белок от массы тела, жиры 25% калорий, углеводы — остаток. Это справочные оценки, а не персональный план питания.',
  headers: {
    calories: 'Калории',
    protein: 'Белки, г',
    fat: 'Жиры, г',
    carbs: 'Углеводы, г',
  },
  note: 'Граммы округлены так же, как в калькуляторе. При низкой калорийности и цели «Похудеть» доля белка может выйти за диапазон для взрослых: страница показывает числа как есть. Введите свои калории и вес в форме выше.',
} as const;

function splitRow(calories: number, goal: MacroGoal): RuMacroSplitRow {
  const result = calculateMacros({ calories, weightKg: RU_MACRO_WEIGHT_KG, goal });
  if (!result) throw new Error(`Russian macro row out of range: ${goal} ${calories} kcal`);
  return {
    calories,
    proteinG: result.protein.grams,
    fatG: result.fat.grams,
    carbsG: result.carbs.grams,
  };
}

/** Gram splits from `calculateMacros` at 70 kg for one goal. */
export function ruMacroSplitRows(goal: MacroGoal): RuMacroSplitRow[] {
  return RU_MACRO_CALORIES.map((calories) => splitRow(calories, goal));
}

export function ruMacroGoalLabel(goal: MacroGoal): string {
  return MACRO_RU.form.goalOptions[goal].label;
}
