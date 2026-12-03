import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateHeartRateZones, maxHeartRateByAge, maxHeartRateTanaka } from '../src/lib/heart-rate-zones';

test('220 − age', () => {
  assert.equal(maxHeartRateByAge(30), 190);
  assert.equal(maxHeartRateByAge(18), 202);
  assert.equal(maxHeartRateByAge(80), 140);
});

test('Tanaka 208 − 0.7 × age, rounded to a whole bpm with halves up', () => {
  assert.equal(maxHeartRateTanaka(30), 187); // 208 − 21
  assert.equal(maxHeartRateTanaka(18), 195); // 208 − 12.6 = 195.4
  assert.equal(maxHeartRateTanaka(80), 152); // 208 − 56
  assert.equal(maxHeartRateTanaka(35), 184); // 208 − 24.5 = 183.5 → 184
  assert.equal(maxHeartRateTanaka(65), 163); // 208 − 45.5 = 162.5 → 163
});

test('the two intensities of 220 − age reproduce the American Heart Association table', () => {
  // AHA "Target Heart Rates Chart": age → 50–85% zone and age-predicted maximum.
  const table: Array<[number, number, number, number]> = [
    [20, 100, 170, 200],
    [30, 95, 162, 190],
    [35, 93, 157, 185],
    [40, 90, 153, 180],
    [45, 88, 149, 175],
    [50, 85, 145, 170],
    [55, 83, 140, 165],
    [60, 80, 136, 160],
    [65, 78, 132, 155],
    [70, 75, 128, 150],
  ];
  for (const [age, low, high, max] of table) {
    const result = calculateHeartRateZones({ age });
    assert.ok(result);
    assert.equal(result.maxByAge, max, `max at ${age}`);
    assert.equal(result.ofMax.byAge.moderate.low, low, `50% at ${age}`);
    assert.equal(result.ofMax.byAge.vigorous.high, high, `85% at ${age}`);
  }
});

test('known value: age 30, no resting heart rate', () => {
  const result = calculateHeartRateZones({ age: 30 });
  assert.ok(result);
  assert.equal(result.maxByAge, 190);
  assert.equal(result.maxTanaka, 187);
  // 220 − age: 50% = 95, 70% = 133, 85% = 161.5 → 162.
  assert.deepEqual(result.ofMax.byAge, { moderate: { low: 95, high: 133 }, vigorous: { low: 133, high: 162 } });
  // Tanaka 187: 93.5 → 94, 130.9 → 131, 158.95 → 159.
  assert.deepEqual(result.ofMax.tanaka, { moderate: { low: 94, high: 131 }, vigorous: { low: 131, high: 159 } });
  assert.equal(result.reserve, null);
  assert.equal(result.restingRejected, false);
});

test('known value: Karvonen reserve for age 30 and resting 60 bpm', () => {
  const result = calculateHeartRateZones({ age: 30, resting: 60 });
  assert.ok(result);
  assert.ok(result.reserve);
  // 220 − age: reserve 130 → 50%: 65 + 60 = 125; 70%: 91 + 60 = 151; 85%: 110.5 + 60 = 170.5 → 171.
  assert.deepEqual(result.reserve.byAge, { moderate: { low: 125, high: 151 }, vigorous: { low: 151, high: 171 } });
  // Tanaka 187: reserve 127 → 63.5 + 60 = 123.5 → 124; 88.9 + 60 = 148.9 → 149; 107.95 + 60 = 167.95 → 168.
  assert.deepEqual(result.reserve.tanaka, { moderate: { low: 124, high: 149 }, vigorous: { low: 149, high: 168 } });
  assert.equal(result.restingRejected, false);
});

test('a lower resting heart rate gives a lower start of the reserve range', () => {
  const low = calculateHeartRateZones({ age: 40, resting: 50 })?.reserve?.byAge.moderate.low;
  const high = calculateHeartRateZones({ age: 40, resting: 80 })?.reserve?.byAge.moderate.low;
  assert.ok(low !== undefined && high !== undefined);
  assert.ok(low < high);
});

test('the ranges are ordered and touch at 70%', () => {
  for (let age = 18; age <= 80; age += 1) {
    const result = calculateHeartRate(age, 65);
    for (const set of [result.ofMax.byAge, result.ofMax.tanaka, result.reserve!.byAge, result.reserve!.tanaka]) {
      assert.ok(set.moderate.low < set.moderate.high, `age ${age}`);
      assert.equal(set.moderate.high, set.vigorous.low, `age ${age}`);
      assert.ok(set.vigorous.low < set.vigorous.high, `age ${age}`);
    }
  }
});

function calculateHeartRate(age: number, resting: number) {
  const result = calculateHeartRateZones({ age, resting });
  assert.ok(result?.reserve);
  return result;
}

test('age limits are 18 to 80, whole years only', () => {
  assert.ok(calculateHeartRateZones({ age: 18 }));
  assert.ok(calculateHeartRateZones({ age: 80 }));
  assert.equal(calculateHeartRateZones({ age: 17 }), null);
  assert.equal(calculateHeartRateZones({ age: 81 }), null);
  assert.equal(calculateHeartRateZones({ age: 30.5 }), null);
  assert.equal(calculateHeartRateZones({ age: Number.NaN }), null);
  assert.equal(calculateHeartRateZones({ age: Number.POSITIVE_INFINITY }), null);
});

test('a resting heart rate outside 30–120 bpm, or fractional, is rejected and no reserve is shown', () => {
  for (const resting of [29, 121, 0, -5, 60.5, Number.POSITIVE_INFINITY]) {
    const result = calculateHeartRateZones({ age: 30, resting });
    assert.ok(result, String(resting));
    assert.equal(result.reserve, null, String(resting));
    assert.equal(result.restingRejected, true, String(resting));
  }
});

test('an empty resting heart rate (NaN or undefined) just skips the reserve', () => {
  for (const resting of [undefined, Number.NaN]) {
    const result = calculateHeartRateZones({ age: 30, resting });
    assert.ok(result);
    assert.equal(result.reserve, null);
    assert.equal(result.restingRejected, false);
  }
});

test('a resting heart rate at or above the estimated maximum is rejected', () => {
  // Age 80: Tanaka gives 152, 220 − age gives 140, so 140 is not below the lower maximum.
  const result = calculateHeartRateZones({ age: 80, resting: 120 });
  assert.ok(result?.reserve, '120 < 140 is fine');
  assert.equal(calculateHeartRateZones({ age: 80, resting: 140 })?.restingRejected, true);
});
