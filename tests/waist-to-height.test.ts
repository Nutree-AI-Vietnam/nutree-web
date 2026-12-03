import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateWaistToHeight, waistToHeightBand } from '../src/lib/waist-to-height';

test("NICE's worked example: 96.5 cm ÷ 170 cm is 0.57, increased", () => {
  const result = calculateWaistToHeight({ waistCm: 96.5, heightCm: 170 });
  assert.equal(result?.ratio, 0.57);
  assert.equal(result?.band, 'increased');
});

test("NICE's worked example in inches gives the same ratio: 38 in ÷ 67 in", () => {
  const result = calculateWaistToHeight({ waistCm: 38 * 2.54, heightCm: 67 * 2.54 });
  assert.equal(result?.ratio, 0.57);
});

test('units cancel: the same body in cm and in inches gives the same ratio', () => {
  const cm = calculateWaistToHeight({ waistCm: 80, heightCm: 170 });
  const inches = calculateWaistToHeight({ waistCm: 80 / 2.54 * 2.54, heightCm: (170 / 2.54) * 2.54 });
  assert.equal(cm?.ratio, inches?.ratio);
});

test('the bands follow NICE 1.9.14 at their edges', () => {
  assert.equal(waistToHeightBand(0.39), 'below');
  assert.equal(waistToHeightBand(0.4), 'healthy');
  assert.equal(waistToHeightBand(0.49), 'healthy');
  assert.equal(waistToHeightBand(0.5), 'increased');
  assert.equal(waistToHeightBand(0.59), 'increased');
  assert.equal(waistToHeightBand(0.6), 'high');
  assert.equal(waistToHeightBand(0.85), 'high');
});

test('known values by hand', () => {
  assert.deepEqual(calculateWaistToHeight({ waistCm: 80, heightCm: 170 }), { ratio: 0.47, band: 'healthy', halfHeightCm: 85 }); // 0.4706
  assert.equal(calculateWaistToHeight({ waistCm: 85, heightCm: 170 })?.band, 'increased'); // exactly 0.5
  assert.equal(calculateWaistToHeight({ waistCm: 84, heightCm: 170 })?.ratio, 0.49); // 0.4941
  assert.equal(calculateWaistToHeight({ waistCm: 102, heightCm: 170 })?.band, 'high'); // exactly 0.6
  assert.equal(calculateWaistToHeight({ waistCm: 64, heightCm: 170 })?.band, 'below'); // 0.3765
});

test('the ratio is read after rounding to two decimals, as in the NICE examples', () => {
  // 84.6 ÷ 170 = 0.4976, shown and banded as 0.50
  const result = calculateWaistToHeight({ waistCm: 84.6, heightCm: 170 });
  assert.equal(result?.ratio, 0.5);
  assert.equal(result?.band, 'increased');
});

test('half of the height is the waist that gives a ratio of 0.5', () => {
  assert.equal(calculateWaistToHeight({ waistCm: 70, heightCm: 163 })?.halfHeightCm, 81.5);
});

test('missing, non-numeric or out-of-range input gives no result', () => {
  assert.equal(calculateWaistToHeight({ waistCm: Number.NaN, heightCm: 170 }), null);
  assert.equal(calculateWaistToHeight({ waistCm: 80, heightCm: Number.NaN }), null);
  assert.equal(calculateWaistToHeight({ waistCm: 0, heightCm: 170 }), null);
  assert.equal(calculateWaistToHeight({ waistCm: 80, heightCm: 0 }), null);
  assert.equal(calculateWaistToHeight({ waistCm: -80, heightCm: 170 }), null);
  assert.equal(calculateWaistToHeight({ waistCm: 80, heightCm: 119 }), null);
  assert.equal(calculateWaistToHeight({ waistCm: 300, heightCm: 170 }), null);
  assert.equal(calculateWaistToHeight({ waistCm: Number.POSITIVE_INFINITY, heightCm: 170 }), null);
});
