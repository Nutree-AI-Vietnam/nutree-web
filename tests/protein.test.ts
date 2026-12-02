import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateProtein, poundsToKg } from '../src/lib/protein';

test('general adults get the WHO/FAO/UNU safe level of 0.83 g/kg', () => {
  const result = calculateProtein({ weightKg: 60, profile: 'general' });
  assert.ok(result);
  assert.equal(result.perKgLow, 0.83);
  assert.equal(result.gramsLow, 50); // 49.8
  assert.equal(result.gramsHigh, 50);
  assert.equal(result.perMeal, null);
});

test('adults over 65 get 1.0 to 1.2 g/kg (PROT-AGE)', () => {
  const result = calculateProtein({ weightKg: 70, profile: 'older' });
  assert.equal(result?.gramsLow, 70);
  assert.equal(result?.gramsHigh, 84);
  assert.equal(result?.perMeal, null);
});

test('people who exercise get 1.4 to 2.0 g/kg and a 0.25 g/kg meal dose (ISSN)', () => {
  const result = calculateProtein({ weightKg: 70, profile: 'active' });
  assert.equal(result?.gramsLow, 98);
  assert.equal(result?.gramsHigh, 140);
  assert.equal(result?.perMeal, 18); // 17.5 rounds to 18
});

test('no result outside 35 to 250 kg, or for a missing weight', () => {
  assert.equal(calculateProtein({ weightKg: 34, profile: 'active' }), null);
  assert.equal(calculateProtein({ weightKg: 251, profile: 'active' }), null);
  assert.equal(calculateProtein({ weightKg: Number.NaN, profile: 'general' }), null);
  assert.equal(calculateProtein({ weightKg: 0, profile: 'general' }), null);
});

test('pounds convert to kilograms', () => {
  assert.ok(Math.abs(poundsToKg(150) - 68.0388555) < 1e-6);
  assert.equal(calculateProtein({ weightKg: poundsToKg(154), profile: 'active' })?.gramsLow, 98);
});
