import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateTdee, inchesToCm, mifflinStJeor, poundsToKg, type TdeeInput } from '../src/lib/tdee';

const man: TdeeInput = { sex: 'male', age: 30, heightCm: 170, weightKg: 65, activity: 'light', goal: 'recomp' };
const woman: TdeeInput = { sex: 'female', age: 30, heightCm: 158, weightKg: 52, activity: 'light', goal: 'recomp' };

test('BMR follows Mifflin–St Jeor', () => {
  // 10 × 65 + 6.25 × 170 − 5 × 30 + 5
  assert.equal(mifflinStJeor('male', 65, 170, 30), 1567.5);
  // 10 × 52 + 6.25 × 158 − 5 × 30 − 161
  assert.equal(mifflinStJeor('female', 52, 158, 30), 1196.5);
});

test('TDEE is BMR times the middle of the activity band, with the band shown as a range', () => {
  const result = calculateTdee(man);
  assert.ok(result);
  assert.equal(result.bmr, 1570);
  assert.equal(result.tdee, 2430); // 1567.5 × 1.55
  assert.equal(result.tdeeLow, 2190); // × 1.40
  assert.equal(result.tdeeHigh, 2650); // × 1.69
  assert.equal(calculateTdee({ ...man, activity: 'moderate' })?.tdee, 2900); // × 1.85
  assert.equal(calculateTdee({ ...man, activity: 'vigorous' })?.tdee, 3450); // × 2.2
});

test('the goal moves the target by 300 kcal either way', () => {
  assert.equal(calculateTdee({ ...man, goal: 'cut' })?.target, 2130);
  assert.equal(calculateTdee({ ...man, goal: 'recomp' })?.target, 2430);
  assert.equal(calculateTdee({ ...man, goal: 'bulk' })?.target, 2730);
  assert.equal(calculateTdee({ ...man, goal: 'cut' })?.weeklyBudget, 2130 * 7);
});

test('a cut never goes under BMR or the minimum for the profile', () => {
  // TDEE ≈ 1,855; a 300 kcal cut would be 1,555, above both BMR (1,196.5) and 1,200.
  const usual = calculateTdee({ ...woman, goal: 'cut' });
  assert.equal(usual?.floorApplied, false);
  assert.equal(usual?.target, 1550);

  // BMR 911.5, TDEE ≈ 1,413; a cut would be 1,113, under the 1,200 kcal minimum.
  const small = calculateTdee({ sex: 'female', age: 70, heightCm: 140, weightKg: 40, activity: 'light', goal: 'cut' });
  assert.equal(small?.floorApplied, true);
  assert.equal(small?.target, 1200);

  // A man at the same size is held at 1,500 kcal.
  const smallMan = calculateTdee({ sex: 'male', age: 70, heightCm: 140, weightKg: 40, activity: 'light', goal: 'cut' });
  assert.equal(smallMan?.floorApplied, true);
  assert.equal(smallMan?.target, 1500);
});

test('protein is 1.4 to 2.0 g per kg of body weight', () => {
  const result = calculateTdee(man);
  assert.equal(result?.proteinLow, 91);
  assert.equal(result?.proteinHigh, 130);
});

test('inputs outside the adult ranges give no result', () => {
  assert.equal(calculateTdee({ ...man, age: 15 }), null);
  assert.equal(calculateTdee({ ...man, heightCm: 90 }), null);
  assert.equal(calculateTdee({ ...man, weightKg: Number.NaN }), null);
});

test('imperial inputs convert before the calculation', () => {
  assert.ok(Math.abs(poundsToKg(150) - 68.04) < 0.01);
  assert.ok(Math.abs(inchesToCm(70) - 177.8) < 0.001);
});
