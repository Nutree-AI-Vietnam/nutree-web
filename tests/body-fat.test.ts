import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bodyDensity, calculateBodyFat, inchesToCm, siriPercent, type BodyFatInput } from '../src/lib/body-fat';

const man: BodyFatInput = { sex: 'male', heightCm: 178, neckCm: 38, waistCm: 86 };
const woman: BodyFatInput = { sex: 'female', heightCm: 165, neckCm: 32, waistCm: 75, hipCm: 98 };

function percent(input: BodyFatInput): number {
  const result = calculateBodyFat(input);
  assert.ok(result.ok);
  return result.bodyFatPercent;
}

test('known value, man: 178 cm, neck 38, waist 86', () => {
  // waist − neck = 48; log10(48) = 1.68124, log10(178) = 2.25042
  // density = 1.0324 − 0.19077 × 1.68124 + 0.15456 × 2.25042 = 1.05949
  // 495 ÷ 1.05949 − 450 = 17.2
  assert.ok(Math.abs(bodyDensity('male', 48, 178) - 1.05949) < 1e-4);
  assert.equal(percent(man), 17.2);
});

test('known value, woman: 165 cm, neck 32, waist 75, hip 98', () => {
  // waist + hip − neck = 141; log10(141) = 2.14922, log10(165) = 2.21748
  // density = 1.29579 − 0.35004 × 2.14922 + 0.221 × 2.21748 = 1.03354
  // 495 ÷ 1.03354 − 450 = 28.9
  assert.ok(Math.abs(bodyDensity('female', 141, 165) - 1.03354) < 1e-4);
  assert.equal(percent(woman), 28.9);
});

test('the Siri conversion: density 1.0 is 45 %', () => {
  assert.equal(siriPercent(1), 45);
});

test('fat mass and lean mass add up to the weight when a weight is given', () => {
  const result = calculateBodyFat({ ...man, weightKg: 80 });
  assert.ok(result.ok);
  assert.equal(result.fatMassKg, 13.8); // 80 × 17.204 % = 13.76
  assert.equal(result.leanMassKg, 66.2);
  assert.ok(Math.abs((result.fatMassKg ?? 0) + (result.leanMassKg ?? 0) - 80) < 0.11);
});

test('without a weight, or with an impossible one, only the percentage is returned', () => {
  const none = calculateBodyFat(man);
  assert.ok(none.ok);
  assert.equal(none.fatMassKg, undefined);
  const silly = calculateBodyFat({ ...man, weightKg: 5 });
  assert.ok(silly.ok);
  assert.equal(silly.leanMassKg, undefined);
});

test('a larger waist gives a higher result, a larger neck a lower one', () => {
  assert.ok(percent({ ...man, waistCm: 96 }) > percent(man));
  assert.ok(percent({ ...man, neckCm: 42 }) < percent(man));
});

test('for women the hip counts, for men it is ignored', () => {
  assert.ok(percent({ ...woman, hipCm: 108 }) > percent(woman));
  assert.equal(percent({ ...man, hipCm: 300 }), percent(man));
});

test('imperial entry gives the same result as the same lengths in centimetres', () => {
  const inches = { heightCm: inchesToCm(70), neckCm: inchesToCm(15), waistCm: inchesToCm(34) };
  const cm = { heightCm: 177.8, neckCm: 38.1, waistCm: 86.36 };
  assert.equal(percent({ sex: 'male', ...inches }), percent({ sex: 'male', ...cm }));
});

test('a waist that is not larger than the neck gives no result for men', () => {
  assert.deepEqual(calculateBodyFat({ ...man, neckCm: 45, waistCm: 45 }), { ok: false, reason: 'waist-not-above-neck' });
  assert.deepEqual(calculateBodyFat({ ...man, neckCm: 45, waistCm: 42 }), { ok: false, reason: 'waist-not-above-neck' });
  assert.ok(calculateBodyFat({ ...man, neckCm: 45, waistCm: 90 }).ok);
});

test('for women a waist smaller than the neck is still fine while waist + hip is above the neck', () => {
  assert.ok(calculateBodyFat({ sex: 'female', heightCm: 165, neckCm: 40, waistCm: 40, hipCm: 100 }).ok);
});

test('missing, non-numeric or out-of-range input gives no result', () => {
  assert.deepEqual(calculateBodyFat({ ...woman, hipCm: undefined }), { ok: false, reason: 'invalid' });
  assert.deepEqual(calculateBodyFat({ ...man, heightCm: Number.NaN }), { ok: false, reason: 'invalid' });
  assert.deepEqual(calculateBodyFat({ ...man, neckCm: 0 }), { ok: false, reason: 'invalid' });
  assert.deepEqual(calculateBodyFat({ ...man, heightCm: 300 }), { ok: false, reason: 'invalid' });
  assert.deepEqual(calculateBodyFat({ ...man, waistCm: Number.POSITIVE_INFINITY }), { ok: false, reason: 'invalid' });
  assert.deepEqual(calculateBodyFat({ ...man, sex: 'x' as never }), { ok: false, reason: 'invalid' });
});

test('a result outside 0–100 % is rejected rather than shown', () => {
  // A very small waist over neck gap with a very tall height drives the formula below zero.
  const result = calculateBodyFat({ sex: 'male', heightCm: 230, neckCm: 40, waistCm: 41 });
  assert.deepEqual(result, { ok: false, reason: 'implausible' });
});
