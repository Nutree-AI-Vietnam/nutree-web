import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bmiSources } from '../src/lib/bmi-content';
import {
  asianActionPoint,
  bodyMassIndex,
  calculateBmi,
  chinaCategory,
  inchesToCm,
  japanCategory,
  poundsToKg,
  whoCategory,
} from '../src/lib/bmi';

test('BMI is weight in kg over height in metres squared', () => {
  assert.equal(bodyMassIndex(65, 170), 65 / 1.7 ** 2);
  assert.equal(calculateBmi({ age: 30, heightCm: 170, weightKg: 65 })?.bmi, 22.5);
});

test('WHO adult categories sit on 18.5, 25, 30, 35 and 40 (TRS 894, table 2.1)', () => {
  assert.equal(whoCategory(18.4), 'underweight');
  assert.equal(whoCategory(18.5), 'normal');
  assert.equal(whoCategory(24.9), 'normal');
  assert.equal(whoCategory(25), 'overweight');
  assert.equal(whoCategory(29.9), 'overweight');
  assert.equal(whoCategory(30), 'obese1');
  assert.equal(whoCategory(35), 'obese2');
  assert.equal(whoCategory(40), 'obese3');
});

test('Asian action points are 23.0, 27.5, 32.5 and 37.5', () => {
  assert.equal(asianActionPoint(22.9), null);
  assert.equal(asianActionPoint(23), 23);
  assert.equal(asianActionPoint(27.4), 23);
  assert.equal(asianActionPoint(27.5), 27.5);
  assert.equal(asianActionPoint(32.5), 32.5);
  assert.equal(asianActionPoint(41), 37.5);
});

test('Japan (JASSO) calls BMI 25 and over obesity, in four classes', () => {
  assert.equal(japanCategory(18.4), 'low');
  assert.equal(japanCategory(24.9), 'normal');
  assert.equal(japanCategory(25), 'obese1');
  assert.equal(japanCategory(30), 'obese2');
  assert.equal(japanCategory(35), 'obese3');
  assert.equal(japanCategory(40), 'obese4');
});

test('China (WS/T 428-2013) draws overweight at 24.0 and obesity at 28.0', () => {
  assert.equal(chinaCategory(18.4), 'low');
  assert.equal(chinaCategory(23.9), 'normal');
  assert.equal(chinaCategory(24), 'overweight');
  assert.equal(chinaCategory(27.9), 'overweight');
  assert.equal(chinaCategory(28), 'obese');
});

test('the category follows the BMI as displayed, to one decimal', () => {
  // 24.96 shows as 25.0, so it is classed as 25.0
  const result = calculateBmi({ age: 30, heightCm: 100 * Math.sqrt(100 / 24.96) , weightKg: 100 });
  assert.equal(result?.bmi, 25);
  assert.equal(result?.who, 'overweight');
});

test('the healthy weight range is BMI 18.5 to 24.9 at the entered height', () => {
  const result = calculateBmi({ age: 30, heightCm: 170, weightKg: 65 });
  assert.equal(result?.healthyLowKg, 53.5); // 18.5 × 2.89
  assert.equal(result?.healthyHighKg, 72); // 24.9 × 2.89 = 71.96
});

test('no result for children, or for heights and weights outside the adult range', () => {
  assert.equal(calculateBmi({ age: 17, heightCm: 170, weightKg: 65 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: 100, weightKg: 65 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: 170, weightKg: 20 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: Number.NaN, weightKg: 65 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: 170, weightKg: 0 }), null);
});

test('imperial units convert exactly', () => {
  assert.equal(inchesToCm(10), 25.4);
  assert.ok(Math.abs(poundsToKg(100) - 45.359237) < 1e-9);
});

test('every source link is https and the Japanese and Chinese pages cite their national standard', () => {
  for (const language of ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] as const) {
    for (const source of bmiSources(language)) assert.ok(source.href.startsWith('https://'));
  }
  assert.ok(bmiSources('ja').some((source) => source.href.includes('mhlw.go.jp')));
  assert.ok(bmiSources('zh').some((source) => source.href.includes('gov.cn')));
  assert.equal(bmiSources('en').length, 2);
});
