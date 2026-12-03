import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AMDR, calculateMacros, FAT_SHARE, KCAL_PER_GRAM, proteinPerKgFor, type MacroGoal } from '../src/lib/macro';
import { PROTEIN_PER_KG } from '../src/lib/protein';

test('energy per gram is 4, 4 and 9 kcal (Atwater general factors)', () => {
  assert.deepEqual(KCAL_PER_GRAM, { protein: 4, carbs: 4, fat: 9 });
});

test('the adult ranges are 10–35% protein, 45–65% carbohydrate, 20–35% fat', () => {
  assert.deepEqual(AMDR.protein, { low: 10, high: 35 });
  assert.deepEqual(AMDR.carbs, { low: 45, high: 65 });
  assert.deepEqual(AMDR.fat, { low: 20, high: 35 });
  assert.ok(FAT_SHARE * 100 >= AMDR.fat.low && FAT_SHARE * 100 <= AMDR.fat.high);
});

test('protein per kg comes from the ranges in protein.ts, with no new number', () => {
  assert.equal(proteinPerKgFor('maintain'), PROTEIN_PER_KG.general.low); // 0.83
  assert.equal(proteinPerKgFor('lose'), PROTEIN_PER_KG.active.high); // 2.0
  assert.equal(proteinPerKgFor('build'), (PROTEIN_PER_KG.active.low + PROTEIN_PER_KG.active.high) / 2); // 1.7
  assert.equal(proteinPerKgFor('maintain'), 0.83);
  assert.ok(Math.abs(proteinPerKgFor('build') - 1.7) < 1e-9);
});

test('known value: 2,000 kcal, 70 kg, maintain', () => {
  // Protein 0.83 × 70 = 58.1 g = 232 kcal = 11.6% → 12%. Fat 25% = 500 kcal = 55.6 g.
  // Carbohydrate 2,000 − 232.4 − 500 = 1,267.6 kcal = 316.9 g = 63%.
  const result = calculateMacros({ calories: 2000, weightKg: 70, goal: 'maintain' });
  assert.ok(result);
  assert.equal(result.perKg, 0.83);
  assert.deepEqual(result.protein, { grams: 58, kcal: 232, percent: 12, status: 'within' });
  assert.deepEqual(result.fat, { grams: 56, kcal: 500, percent: 25, status: 'within' });
  assert.deepEqual(result.carbs, { grams: 317, kcal: 1268, percent: 63, status: 'within' });
  assert.equal(result.anyOutside, false);
  assert.equal(result.proteinUsesAllCalories, false);
});

test('known value: 2,500 kcal, 80 kg, build muscle', () => {
  // Protein 1.7 × 80 = 136 g = 544 kcal = 21.8% → 22%. Fat 625 kcal = 69.4 g. Carbohydrate 1,331 kcal = 332.75 g = 53%.
  const result = calculateMacros({ calories: 2500, weightKg: 80, goal: 'build' });
  assert.ok(result);
  assert.deepEqual(result.protein, { grams: 136, kcal: 544, percent: 22, status: 'within' });
  assert.deepEqual(result.fat, { grams: 69, kcal: 625, percent: 25, status: 'within' });
  assert.deepEqual(result.carbs, { grams: 333, kcal: 1331, percent: 53, status: 'within' });
  assert.equal(result.anyOutside, false);
});

test('a preset that pushes protein above and carbohydrate below the range says so', () => {
  // Lose fat: 2.0 × 90 = 180 g = 720 kcal of 1,500 = 48% (above 35%). Fat 375 kcal = 25%.
  // Carbohydrate 405 kcal = 101 g = 27% (below 45%).
  const result = calculateMacros({ calories: 1500, weightKg: 90, goal: 'lose' });
  assert.ok(result);
  assert.deepEqual(result.protein, { grams: 180, kcal: 720, percent: 48, status: 'above' });
  assert.deepEqual(result.fat, { grams: 42, kcal: 375, percent: 25, status: 'within' });
  assert.deepEqual(result.carbs, { grams: 101, kcal: 405, percent: 27, status: 'below' });
  assert.equal(result.anyOutside, true);
});

test('protein below 10% of energy is flagged as below', () => {
  // 35 kg × 0.83 = 29 g = 116 kcal of 3,000 = 3.9% → 4%. Carbohydrate takes the rest: 71%, above 65%.
  const result = calculateMacros({ calories: 3000, weightKg: 35, goal: 'maintain' });
  assert.ok(result);
  assert.equal(result.protein.percent, 4);
  assert.equal(result.protein.status, 'below');
  assert.equal(result.carbs.percent, 71);
  assert.equal(result.carbs.status, 'above');
  assert.equal(result.anyOutside, true);
});

test('the three percentages always add up to 100 and the energy adds up to the calories', () => {
  const goals: MacroGoal[] = ['maintain', 'lose', 'build'];
  for (const goal of goals) {
    for (const calories of [1000, 1234, 1800, 2150, 3333, 6000]) {
      for (const weightKg of [35, 52.5, 68, 91.3, 140, 250]) {
        const result = calculateMacros({ calories, weightKg, goal });
        assert.ok(result, `${goal} ${calories} ${weightKg}`);
        assert.equal(result.protein.percent + result.carbs.percent + result.fat.percent, 100);
        // Each share is rounded to the kcal, so the sum may differ from the calories by 1–2 kcal.
        const sum = result.protein.kcal + result.carbs.kcal + result.fat.kcal;
        assert.ok(Math.abs(sum - calories) <= 2, `${goal} ${calories} ${weightKg}: ${sum}`);
      }
    }
  }
});

test('when protein for the body weight needs all the calories, fat and carbohydrate get nothing and it is flagged', () => {
  // 250 kg × 2.0 × 4 = 2,000 kcal, more than the 1,000 available.
  const result = calculateMacros({ calories: 1000, weightKg: 250, goal: 'lose' });
  assert.ok(result);
  assert.equal(result.proteinUsesAllCalories, true);
  assert.deepEqual(result.protein, { grams: 250, kcal: 1000, percent: 100, status: 'above' });
  assert.equal(result.fat.grams, 0);
  assert.equal(result.carbs.grams, 0);
  assert.equal(result.fat.status, 'below');
  assert.equal(result.carbs.status, 'below');
});

test('the edges of the input ranges are accepted', () => {
  assert.ok(calculateMacros({ calories: 1000, weightKg: 35, goal: 'maintain' }));
  assert.ok(calculateMacros({ calories: 6000, weightKg: 250, goal: 'build' }));
});

test('invalid input gives no result', () => {
  assert.equal(calculateMacros({ calories: 999, weightKg: 70, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 6001, weightKg: 70, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: 34, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: 251, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: Number.NaN, weightKg: 70, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: Number.POSITIVE_INFINITY, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: 70, goal: 'cut' as never }), null);
});
