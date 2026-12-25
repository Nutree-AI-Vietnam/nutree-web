import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import {
  DISH_WHEEL,
  SPIN_MS,
  angleAt,
  pickSlice,
  sliceAt,
  stopAngle,
} from '../src/lib/lucky-wheel';

test('the wheel stops on the slice that was picked, from any start', () => {
  for (const from of [0, 22.5, 1234.5]) {
    for (let index = 0; index < 8; index += 1) {
      for (const offset of [-1, 0, 1]) {
        const to = stopAngle(from, index, 8, offset);
        assert.ok(to - from >= 6 * 360);
        assert.equal(sliceAt(angleAt(from, to, SPIN_MS), 8), index);
      }
    }
  }
});

test('every slice is equally likely', () => {
  for (let index = 0; index < 8; index += 1) {
    assert.equal(pickSlice(8, () => index / 8), index);
    assert.equal(pickSlice(8, () => (index + 0.999) / 8), index);
  }
});

test('every slice gives the same voucher, and every picture exists', () => {
  assert.equal(new Set(DISH_WHEEL.slices.map((slice) => slice.voucher.code)).size, 1);
  for (const slice of DISH_WHEEL.slices) assert.ok(existsSync(`public${slice.image}`), slice.id);
});
