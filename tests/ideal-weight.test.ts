import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateBmi } from '../src/lib/bmi';
import { calculateIdealWeight, classicFormulaKg, FORMULA_MIN_HEIGHT_CM } from '../src/lib/ideal-weight';

test('at exactly 5 feet (152.4 cm) each formula returns its intercept', () => {
  assert.equal(classicFormulaKg('devine', 'male', FORMULA_MIN_HEIGHT_CM), 50);
  assert.equal(classicFormulaKg('devine', 'female', FORMULA_MIN_HEIGHT_CM), 45.5);
  assert.equal(classicFormulaKg('robinson', 'male', FORMULA_MIN_HEIGHT_CM), 52);
  assert.equal(classicFormulaKg('robinson', 'female', FORMULA_MIN_HEIGHT_CM), 49);
  assert.equal(classicFormulaKg('miller', 'male', FORMULA_MIN_HEIGHT_CM), 56.2);
  assert.equal(classicFormulaKg('miller', 'female', FORMULA_MIN_HEIGHT_CM), 53.1);
  // Hamwi is in pounds: 106 lb and 100 lb × 0.45359237
  assert.ok(Math.abs(classicFormulaKg('hamwi', 'male', FORMULA_MIN_HEIGHT_CM) - 48.08) < 0.01);
  assert.ok(Math.abs(classicFormulaKg('hamwi', 'female', FORMULA_MIN_HEIGHT_CM) - 45.36) < 0.01);
});

test('known value, man, 170 cm (66.93 in, 6.93 in over 5 ft)', () => {
  const result = calculateIdealWeight({ sex: 'male', heightCm: 170 });
  assert.ok(result?.formulas);
  assert.equal(result.formulas.devine, 65.9); // 50 + 2.3 × 6.929 = 65.94
  assert.equal(result.formulas.robinson, 65.2); // 52 + 1.9 × 6.929 = 65.17
  assert.equal(result.formulas.miller, 66.0); // 56.2 + 1.41 × 6.929 = 65.97
  assert.equal(result.formulas.hamwi, 66.9); // (106 + 6 × 6.929) lb = 147.57 lb = 66.94 kg
});

test('known value, woman, 170 cm', () => {
  const result = calculateIdealWeight({ sex: 'female', heightCm: 170 });
  assert.ok(result?.formulas);
  assert.equal(result.formulas.devine, 61.4); // 45.5 + 2.3 × 6.929 = 61.44
  assert.equal(result.formulas.robinson, 60.8); // 49 + 1.7 × 6.929 = 60.78
  assert.equal(result.formulas.miller, 62.5); // 53.1 + 1.36 × 6.929 = 62.52
  assert.equal(result.formulas.hamwi, 61.1); // (100 + 5 × 6.929) lb = 134.65 lb = 61.08 kg
});

test('the BMI range at 170 cm is 18.5–24.9 × 1.7², the same figures as the BMI tool', () => {
  const result = calculateIdealWeight({ sex: 'male', heightCm: 170 });
  assert.ok(result);
  assert.equal(result.rangeLowKg, 53.5); // 18.5 × 2.89 = 53.465
  assert.equal(result.rangeHighKg, 72.0); // 24.9 × 2.89 = 71.961
  const bmi = calculateBmi({ age: 30, heightCm: 170, weightKg: 60 });
  assert.equal(result.rangeLowKg, bmi?.healthyLowKg);
  assert.equal(result.rangeHighKg, bmi?.healthyHighKg);
});

test('the Asian reference is the weight at BMI 23.0', () => {
  const result = calculateIdealWeight({ sex: 'female', heightCm: 170 });
  assert.equal(result?.asianPointKg, 66.5); // 23 × 2.89 = 66.47
});

test('the BMI range does not depend on sex', () => {
  const a = calculateIdealWeight({ sex: 'male', heightCm: 180 });
  const b = calculateIdealWeight({ sex: 'female', heightCm: 180 });
  assert.equal(a?.rangeLowKg, b?.rangeLowKg);
  assert.equal(a?.rangeHighKg, b?.rangeHighKg);
});

test('under 5 feet the formulas are not shown but the BMI range still is', () => {
  const result = calculateIdealWeight({ sex: 'female', heightCm: 150 });
  assert.ok(result);
  assert.equal(result.formulas, null);
  assert.equal(result.rangeLowKg, 41.6); // 18.5 × 2.25 = 41.625
  assert.equal(result.rangeHighKg, 56.0); // 24.9 × 2.25 = 56.025
});

test('every formula rises with height', () => {
  const short = calculateIdealWeight({ sex: 'male', heightCm: 160 });
  const tall = calculateIdealWeight({ sex: 'male', heightCm: 190 });
  assert.ok(short?.formulas && tall?.formulas);
  for (const key of ['devine', 'robinson', 'miller', 'hamwi'] as const) {
    assert.ok(tall.formulas[key] > short.formulas[key], key);
  }
});

test('missing, non-numeric or out-of-range height gives no result', () => {
  assert.equal(calculateIdealWeight({ sex: 'male', heightCm: Number.NaN }), null);
  assert.equal(calculateIdealWeight({ sex: 'male', heightCm: 0 }), null);
  assert.equal(calculateIdealWeight({ sex: 'male', heightCm: 119 }), null);
  assert.equal(calculateIdealWeight({ sex: 'male', heightCm: 231 }), null);
  assert.equal(calculateIdealWeight({ sex: 'other' as never, heightCm: 170 }), null);
});
