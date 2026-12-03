import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ACTIVITIES, calculateCaloriesBurned, isActivity } from '../src/lib/calories-burned';

test('known value: brisk walking (MET 4.8), 70 kg, 30 minutes', () => {
  // 4.8 × 70 × 0.5 = 168 kcal; an hour is 336.
  const result = calculateCaloriesBurned({ weightKg: 70, activity: 'walking-brisk', minutes: 30 });
  assert.ok(result);
  assert.equal(result.met, 4.8);
  assert.equal(result.code, '17200');
  assert.equal(result.session, 168);
  assert.equal(result.perHour, 336);
});

test('known value: running at 6 mph (MET 9.3), 60 kg, 45 minutes', () => {
  // 9.3 × 60 × 0.75 = 418.5 → 419 (halves up); an hour is 558.
  const result = calculateCaloriesBurned({ weightKg: 60, activity: 'running-moderate', minutes: 45 });
  assert.ok(result);
  assert.equal(result.session, 419);
  assert.equal(result.perHour, 558);
});

test('known value: Hatha yoga (MET 2.3), 80 kg, 60 minutes is 2.3 × 80 = 184 kcal', () => {
  const result = calculateCaloriesBurned({ weightKg: 80, activity: 'yoga', minutes: 60 });
  assert.ok(result);
  assert.equal(result.session, 184);
  assert.equal(result.perHour, 184);
});

test('known value: swimming laps, slow (MET 5.8), 55.5 kg, 20 minutes', () => {
  // 5.8 × 55.5 × (20 / 60) = 107.3 → 107
  const result = calculateCaloriesBurned({ weightKg: 55.5, activity: 'swimming-easy', minutes: 20 });
  assert.ok(result);
  assert.equal(result.session, 107);
  assert.equal(result.perHour, 322); // 5.8 × 55.5 = 321.9
});

test('calories scale linearly with weight and with time', () => {
  const base = calculateCaloriesBurned({ weightKg: 50, activity: 'cycling-moderate', minutes: 30 });
  const heavier = calculateCaloriesBurned({ weightKg: 100, activity: 'cycling-moderate', minutes: 30 });
  const longer = calculateCaloriesBurned({ weightKg: 50, activity: 'cycling-moderate', minutes: 60 });
  assert.equal(base?.session, 200); // 8.0 × 50 × 0.5
  assert.equal(heavier?.session, 400);
  assert.equal(longer?.session, 400);
});

test('every activity has a Compendium code and a positive MET, and ids are unique', () => {
  assert.ok(ACTIVITIES.length >= 14 && ACTIVITIES.length <= 18);
  assert.equal(new Set(ACTIVITIES.map((a) => a.id)).size, ACTIVITIES.length);
  assert.equal(new Set(ACTIVITIES.map((a) => a.code)).size, ACTIVITIES.length);
  for (const activity of ACTIVITIES) {
    assert.match(activity.code, /^\d{5}$/, activity.id);
    assert.ok(activity.met > 0 && activity.met < 25, activity.id);
    assert.ok(isActivity(activity.id));
  }
});

test('the MET values match the 2024 Adult Compendium rows they were taken from', () => {
  const expected: Record<string, [string, number]> = {
    'walking-moderate': ['17190', 3.8],
    'walking-brisk': ['17200', 4.8],
    'walking-very-brisk': ['17220', 5.5],
    hiking: ['17080', 6.0],
    stairs: ['17131', 6.8],
    'running-easy': ['12030', 8.5],
    'running-moderate': ['12050', 9.3],
    'running-fast': ['12060', 10.5],
    'cycling-leisure': ['01010', 4.0],
    'cycling-moderate': ['01030', 8.0],
    'swimming-easy': ['18240', 5.8],
    'swimming-fast': ['18290', 8.0],
    strength: ['02054', 3.5],
    yoga: ['02150', 2.3],
    housework: ['05030', 3.3],
    dancing: ['03042', 6.0],
  };
  for (const activity of ACTIVITIES) {
    assert.deepEqual([activity.code, activity.met], expected[activity.id], activity.id);
  }
  assert.equal(Object.keys(expected).length, ACTIVITIES.length);
});

test('limits: weight 35–250 kg and 1–600 minutes', () => {
  const ok = { weightKg: 70, activity: 'yoga', minutes: 30 } as const;
  assert.ok(calculateCaloriesBurned({ ...ok, weightKg: 35 }));
  assert.ok(calculateCaloriesBurned({ ...ok, weightKg: 250 }));
  assert.ok(calculateCaloriesBurned({ ...ok, minutes: 1 }));
  assert.ok(calculateCaloriesBurned({ ...ok, minutes: 600 }));
  assert.equal(calculateCaloriesBurned({ ...ok, weightKg: 34.9 }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, weightKg: 251 }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, minutes: 0 }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, minutes: 601 }), null);
});

test('invalid input gives no result', () => {
  const ok = { weightKg: 70, activity: 'yoga', minutes: 30 } as const;
  assert.equal(calculateCaloriesBurned({ ...ok, weightKg: Number.NaN }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, minutes: Number.NaN }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, weightKg: Number.POSITIVE_INFINITY }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, minutes: Number.NEGATIVE_INFINITY }), null);
  assert.equal(calculateCaloriesBurned({ ...ok, activity: 'unknown' as never }), null);
  assert.equal(isActivity('unknown'), false);
});
