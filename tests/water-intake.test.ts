import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  calculateWater,
  EFSA_TOTAL_WATER_L,
  GLASS_ML,
  NAM_DRINKS_SHARE,
  NAM_TOTAL_WATER_L,
  WATER_GROUPS,
  type WaterGroup,
} from '../src/lib/water-intake';
import { WATER_INTAKE_EN } from '../src/lib/calculators/water-intake/en';

test('EFSA totals: 2.0 L women, 2.5 L men, 2.3 L pregnancy, 2.7 L lactation', () => {
  assert.deepEqual(EFSA_TOTAL_WATER_L, { woman: 2.0, man: 2.5, pregnant: 2.3, breastfeeding: 2.7 });
});

test('National Academies totals: 2.7 L women, 3.7 L men; none shown for pregnancy or breastfeeding', () => {
  assert.equal(NAM_TOTAL_WATER_L.woman, 2.7);
  assert.equal(NAM_TOTAL_WATER_L.man, 3.7);
  assert.equal(NAM_TOTAL_WATER_L.pregnant, null);
  assert.equal(NAM_TOTAL_WATER_L.breastfeeding, null);
});

test('known value, woman: 2.7 L total, about 80% from drinks = 2.16 L = 2.2 L = 9 glasses of 250 ml', () => {
  const result = calculateWater('woman');
  assert.ok(result?.nam);
  assert.equal(result.efsa.totalL, 2.0);
  assert.equal(result.nam.totalL, 2.7);
  assert.equal(result.nam.drinksShare, 0.8);
  assert.equal(result.nam.drinksL, 2.2);
  assert.equal(result.nam.drinksGlasses, 9); // 2,160 ÷ 250 = 8.64
});

test('known value, man: 3.7 L total, 80% = 2.96 L = 3.0 L = 12 glasses of 250 ml', () => {
  const result = calculateWater('man');
  assert.ok(result?.nam);
  assert.equal(result.efsa.totalL, 2.5);
  assert.equal(result.nam.drinksL, 3.0);
  assert.equal(result.nam.drinksGlasses, 12); // 2,960 ÷ 250 = 11.84
});

test('pregnancy and breastfeeding show the EFSA value only', () => {
  const pregnant = calculateWater('pregnant');
  assert.equal(pregnant?.efsa.totalL, 2.3);
  assert.equal(pregnant?.nam, null);
  const breastfeeding = calculateWater('breastfeeding');
  assert.equal(breastfeeding?.efsa.totalL, 2.7);
  assert.equal(breastfeeding?.nam, null);
});

test('the glass is 250 ml and the drinks share is 80%', () => {
  assert.equal(GLASS_ML, 250);
  assert.equal(NAM_DRINKS_SHARE, 0.8);
});

test('every group has a result, and EFSA is lower than the National Academies for adults', () => {
  for (const group of WATER_GROUPS) assert.ok(calculateWater(group), group);
  for (const group of ['woman', 'man'] as const) {
    const result = calculateWater(group);
    assert.ok(result?.nam && result.efsa.totalL < result.nam.totalL, group);
  }
});

test('there is no body-weight or exercise input: the result depends on the group only', () => {
  assert.equal(calculateWater.length, 1);
  assert.deepEqual(calculateWater('man'), calculateWater('man'));
});

test('an unknown group gives no result', () => {
  assert.equal(calculateWater('child' as WaterGroup), null);
  assert.equal(calculateWater('' as WaterGroup), null);
});

test('the English water description names the real inputs and outputs and stays within 140–155 characters', () => {
  assert.equal(WATER_INTAKE_EN.metaTitle, 'Water intake calculator: EFSA and US values | Nutree');
  assert.equal(WATER_INTAKE_EN.h1, 'Water intake calculator');
  assert.equal(
    WATER_INTAKE_EN.metaDescription,
    'Water intake calculator: pick woman, man, pregnancy or breastfeeding to see EFSA and US daily totals in litres, plus drinks in litres and glasses.',
  );
  const length = [...WATER_INTAKE_EN.metaDescription].length;
  assert.equal(length, 146);
  assert.ok(length >= 140 && length <= 155);
  assert.match(WATER_INTAKE_EN.metaDescription, /litres/);
  assert.doesNotMatch(WATER_INTAKE_EN.metaDescription, /\b(free|gratis)\b/i);
  assert.doesNotMatch(WATER_INTAKE_EN.metaDescription, /weight|activity|climate|ounces/i);
  assert.match(WATER_INTAKE_EN.how.paragraphs[0], /does not calculate from your body weight or your activity/);
});
