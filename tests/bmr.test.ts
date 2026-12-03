import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateBmr, harrisBenedictRevised, katchMcArdle, type BmrInput } from '../src/lib/bmr';
import { mifflinStJeor } from '../src/lib/tdee';

const man: BmrInput = { sex: 'male', age: 30, heightCm: 175, weightKg: 75 };
const woman: BmrInput = { sex: 'female', age: 30, heightCm: 165, weightKg: 60 };

test('revised Harris–Benedict, man: 88.362 + 13.397 W + 4.799 H − 5.677 A', () => {
  // 88.362 + 1,004.775 + 839.825 − 170.31 = 1,762.652
  assert.ok(Math.abs(harrisBenedictRevised('male', 75, 175, 30) - 1762.652) < 1e-9);
});

test('revised Harris–Benedict, woman: 447.593 + 9.247 W + 3.098 H − 4.330 A', () => {
  // 447.593 + 554.82 + 511.17 − 129.9 = 1,383.683
  assert.ok(Math.abs(harrisBenedictRevised('female', 60, 165, 30) - 1383.683) < 1e-9);
});

test('Katch–McArdle: 370 + 21.6 × lean mass', () => {
  assert.equal(katchMcArdle(45), 1342); // 370 + 972
  assert.ok(Math.abs(katchMcArdle(65.6) - 1787.0) < 0.5); // 370 + 1,416.96
});

test('known values, man 30 y, 175 cm, 75 kg, no body fat given', () => {
  // Mifflin–St Jeor: 750 + 1,093.75 − 150 + 5 = 1,698.75 → 1,700. Harris–Benedict 1,762.652 → 1,760.
  const result = calculateBmr(man);
  assert.ok(result);
  assert.equal(result.mifflin, 1700);
  assert.equal(result.harrisBenedict, 1760);
  assert.equal(result.katchMcArdle, null);
  assert.equal(result.leanMassKg, null);
  assert.equal(result.bodyFatInvalid, false);
});

test('known values, woman 30 y, 165 cm, 60 kg, 25% body fat', () => {
  // Mifflin–St Jeor: 600 + 1,031.25 − 150 − 161 = 1,320.25 → 1,320. Harris–Benedict 1,383.683 → 1,380.
  // Lean mass 45 kg → Katch–McArdle 1,342 → 1,340.
  const result = calculateBmr({ ...woman, bodyFatPercent: 25 });
  assert.ok(result);
  assert.equal(result.mifflin, 1320);
  assert.equal(result.harrisBenedict, 1380);
  assert.equal(result.katchMcArdle, 1340);
  assert.equal(result.leanMassKg, 45);
});

test('Mifflin–St Jeor is the function the TDEE calculator uses, not a copy', () => {
  const result = calculateBmr(man);
  assert.equal(result?.mifflin, Math.round(mifflinStJeor('male', 75, 175, 30) / 10) * 10);
});

test('an empty body fat gives no Katch–McArdle value and is not an error', () => {
  for (const bodyFatPercent of [undefined, null]) {
    const result = calculateBmr({ ...woman, bodyFatPercent });
    assert.ok(result);
    assert.equal(result.katchMcArdle, null);
    assert.equal(result.bodyFatInvalid, false);
  }
});

test('a body fat outside 3–60% or not a number is flagged and gives no Katch–McArdle value', () => {
  for (const bodyFatPercent of [2.9, 60.1, 0, -5, 150, Number.NaN]) {
    const result = calculateBmr({ ...woman, bodyFatPercent });
    assert.ok(result, String(bodyFatPercent));
    assert.equal(result.katchMcArdle, null);
    assert.equal(result.bodyFatInvalid, true, String(bodyFatPercent));
    assert.equal(result.mifflin, 1320); // the other two equations still show
  }
  assert.ok(calculateBmr({ ...woman, bodyFatPercent: 3 })?.katchMcArdle);
  assert.ok(calculateBmr({ ...woman, bodyFatPercent: 60 })?.katchMcArdle);
});

test('the equations differ: the same woman gets three numbers', () => {
  const result = calculateBmr({ ...woman, bodyFatPercent: 25 });
  assert.ok(result && result.katchMcArdle !== null);
  assert.equal(new Set([result.mifflin, result.harrisBenedict, result.katchMcArdle]).size, 3);
});

test('invalid input gives no result', () => {
  assert.equal(calculateBmr({ ...man, age: 17 }), null);
  assert.equal(calculateBmr({ ...man, age: 81 }), null);
  assert.equal(calculateBmr({ ...man, heightCm: 129 }), null);
  assert.equal(calculateBmr({ ...man, heightCm: 221 }), null);
  assert.equal(calculateBmr({ ...man, weightKg: 34 }), null);
  assert.equal(calculateBmr({ ...man, weightKg: 251 }), null);
  assert.equal(calculateBmr({ ...man, weightKg: Number.NaN }), null);
  assert.equal(calculateBmr({ ...man, age: Number.POSITIVE_INFINITY }), null);
  assert.equal(calculateBmr({ ...man, sex: 'other' as never }), null);
});
