import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateCalorieDeficit, dailyDeficitFor, PACES, type CalorieDeficitInput } from '../src/lib/calorie-deficit';
import { calculateTdee } from '../src/lib/tdee';

const woman: CalorieDeficitInput = { sex: 'female', age: 30, heightCm: 165, weightKg: 60, activity: 'light', pace: 0.5 };

test('the deficit follows 7,700 kcal per kg, spread over seven days, to the nearest 10 kcal', () => {
  assert.equal(dailyDeficitFor(0.25), 280); // 275 → 280
  assert.equal(dailyDeficitFor(0.5), 550);
  assert.equal(dailyDeficitFor(0.75), 830); // 825 → 830
  assert.equal(dailyDeficitFor(1), 1100);
});

test('known value: woman, 30, 165 cm, 60 kg, light activity, 0.5 kg a week', () => {
  // BMR = 10·60 + 6.25·165 − 5·30 − 161 = 1,320.25; × 1.55 = 2,046 → 2,050
  const result = calculateCalorieDeficit(woman);
  assert.ok(result);
  assert.equal(result.maintenance, 2050);
  assert.equal(result.dailyDeficit, 550);
  assert.equal(result.target, 1500);
  assert.equal(result.percentBelow, 27);
  assert.equal(result.floor, 1200);
  assert.equal(result.belowFloor, false);
  assert.equal(result.slowerPace, null);
  assert.equal(result.fasterThanGradual, false);
});

test('maintenance is the TDEE calculator figure, not a second formula', () => {
  const tdee = calculateTdee({ ...woman, goal: 'recomp' });
  assert.equal(calculateCalorieDeficit(woman)?.maintenance, tdee?.tdee);
});

test('known value: man, 40, 180 cm, 85 kg, moderate activity, 0.75 kg a week', () => {
  // BMR = 850 + 1,125 − 200 + 5 = 1,780; × 1.85 = 3,293 → 3,290
  const result = calculateCalorieDeficit({ sex: 'male', age: 40, heightCm: 180, weightKg: 85, activity: 'moderate', pace: 0.75 });
  assert.ok(result);
  assert.equal(result.maintenance, 3290);
  assert.equal(result.dailyDeficit, 830);
  assert.equal(result.target, 2460);
  assert.equal(result.percentBelow, 25);
  assert.equal(result.belowFloor, false);
});

test('a target under the floor is flagged and the fastest safe listed pace is suggested', () => {
  const result = calculateCalorieDeficit({ ...woman, pace: 1 });
  assert.ok(result);
  assert.equal(result.target, 950);
  assert.equal(result.belowFloor, true);
  assert.equal(result.floor, 1200);
  // 0.75 kg a week leaves 2,050 − 830 = 1,220, which is above 1,200.
  assert.equal(result.slowerPace, 0.75);
  assert.equal(result.fasterThanGradual, true);
});

test('the floor is 1,500 kcal for men', () => {
  const small = { sex: 'male', age: 60, heightCm: 165, weightKg: 62, activity: 'light', pace: 0.75 } as const;
  // BMR 1,356 × 1.55 = 2,102 → 2,100; minus 830 = 1,270, under 1,500.
  const result = calculateCalorieDeficit(small);
  assert.ok(result);
  assert.equal(result.floor, 1500);
  assert.equal(result.belowFloor, result.target < 1500);
  assert.equal(result.belowFloor, true);
});

test('a target exactly on the floor is not flagged', () => {
  let found = false;
  for (let age = 18; age <= 80 && !found; age += 1) {
    for (let weightKg = 36; weightKg <= 120 && !found; weightKg += 1) {
      const result = calculateCalorieDeficit({ ...woman, age, weightKg, pace: 0.25 });
      if (result && result.target === result.floor) {
        found = true;
        assert.equal(result.belowFloor, false);
      }
    }
  }
  assert.ok(found, 'no weight lands the target exactly on 1,200');
});

test('when even the slowest pace is under the floor, no slower pace is offered', () => {
  const tiny = { sex: 'male', age: 80, heightCm: 130, weightKg: 35, activity: 'light', pace: 0.5 } as const;
  const result = calculateCalorieDeficit(tiny);
  assert.ok(result);
  assert.equal(result.belowFloor, true);
  assert.equal(result.slowerPace, null);
});

test('the slowest pace never suggests a slower one', () => {
  const result = calculateCalorieDeficit({ ...woman, weightKg: 36, heightCm: 150, pace: 0.25 });
  assert.ok(result);
  assert.equal(result.slowerPace, null);
});

test('only the 1 kg a week pace is faster than the 1–2 lb a week range', () => {
  for (const pace of PACES) {
    assert.equal(calculateCalorieDeficit({ ...woman, pace })?.fasterThanGradual, pace === 1, String(pace));
  }
});

test('invalid input gives no result', () => {
  assert.equal(calculateCalorieDeficit({ ...woman, age: 17 }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, age: 81 }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, heightCm: 100 }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, weightKg: 20 }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, weightKg: Number.NaN }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, heightCm: Number.POSITIVE_INFINITY }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, pace: 2 as never }), null);
  assert.equal(calculateCalorieDeficit({ ...woman, pace: 0 as never }), null);
});
