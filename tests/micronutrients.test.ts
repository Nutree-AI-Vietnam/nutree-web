import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateMicronutrients, homeCardAmount, type NutrientId } from '../src/lib/micronutrients';

function amount(sex: 'female' | 'male', age: number, id: NutrientId, diet: 'mixed' | 'plant' = 'mixed') {
  const result = calculateMicronutrients({ sex, age, diet });
  assert.ok(result);
  const row = result.find((item) => item.id === id);
  assert.ok(row);
  return row;
}

test('a man of 30 matches the app home card: iron 8, fiber 38, potassium 2500, sodium 2000, sugar 25', () => {
  assert.equal(amount('male', 30, 'iron').amount, 7.9);
  assert.equal(amount('male', 30, 'iron').display, 8);
  assert.equal(amount('male', 30, 'fiber').display, 38);
  assert.equal(amount('male', 30, 'potassium').display, 2500);
  assert.equal(amount('male', 30, 'sodium').display, 2000);
  assert.equal(amount('male', 30, 'sodium').role, 'limit');
  assert.equal(amount('male', 30, 'added-sugar').display, 25);
  assert.equal(amount('male', 30, 'added-sugar').role, 'limit');
  assert.equal(amount('male', 30, 'vitamin-a').amount, 900);
  assert.equal(amount('male', 30, 'calcium').amount, 800);
  assert.equal(amount('male', 30, 'magnesium').amount, 370);
  assert.equal(amount('male', 30, 'zinc').amount, 10);
});

test('a woman of 30 uses the female rows, and a plant diet changes only iron', () => {
  assert.equal(amount('female', 30, 'iron').amount, 17.4);
  assert.equal(amount('female', 30, 'iron').display, 17);
  assert.equal(amount('female', 30, 'fiber').amount, 25);
  assert.equal(amount('female', 30, 'potassium').amount, 2000);
  assert.equal(amount('female', 30, 'vitamin-a').amount, 700);
  assert.equal(amount('female', 30, 'thiamin').amount, 1);
  assert.equal(amount('female', 30, 'iron', 'plant').amount, 26.1);
  assert.equal(amount('female', 30, 'iron', 'plant').display, 26);
  assert.equal(amount('female', 30, 'zinc', 'plant').amount, 8);
});

test('age bands: a woman of 25, a woman of 55, a girl of 17 and a boy of 13', () => {
  assert.equal(amount('female', 25, 'vitamin-a').amount, 650);
  assert.equal(amount('female', 25, 'thiamin').amount, 1.1);
  assert.equal(amount('female', 25, 'magnesium').amount, 270);
  assert.equal(amount('female', 55, 'iron').amount, 6.7);
  assert.equal(amount('female', 55, 'iron').display, 7);
  assert.equal(amount('female', 55, 'fiber').amount, 21);
  assert.equal(amount('female', 17, 'calcium').amount, 1000);
  assert.equal(amount('female', 17, 'iron').amount, 19.8);
  assert.equal(amount('male', 13, 'fiber').amount, 31);
  assert.equal(amount('male', 13, 'potassium').amount, 2400);
  assert.equal(amount('male', 60, 'fiber').amount, 30);
});

test('home-card rounding matches a whole number, and other rows keep one decimal', () => {
  assert.equal(homeCardAmount(7.9), 8);
  assert.equal(homeCardAmount(17.4), 17);
  assert.equal(homeCardAmount(6.5), 7);
  assert.equal(amount('male', 30, 'thiamin').display, 1.2);
  assert.equal(amount('male', 30, 'vitamin-e').display, 6.5);
});

test('ages outside 12 to 120, and a fractional age, have no result', () => {
  assert.equal(calculateMicronutrients({ sex: 'male', age: 11, diet: 'mixed' }), null);
  assert.equal(calculateMicronutrients({ sex: 'female', age: 121, diet: 'plant' }), null);
  assert.equal(calculateMicronutrients({ sex: 'male', age: 30.5, diet: 'mixed' }), null);
  assert.equal(calculateMicronutrients({ sex: 'male', age: Number.NaN, diet: 'mixed' }), null);
  assert.ok(calculateMicronutrients({ sex: 'female', age: 12, diet: 'mixed' }));
  assert.ok(calculateMicronutrients({ sex: 'male', age: 120, diet: 'plant' }));
});
