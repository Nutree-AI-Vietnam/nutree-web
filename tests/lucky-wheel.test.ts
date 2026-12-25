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
  const seen = Array.from({ length: 8 }, (_, value) => pickSlice(8, () => value));
  assert.deepEqual(seen, [0, 1, 2, 3, 4, 5, 6, 7]);
  const draws = [2 ** 32 - 1, 4];
  assert.equal(pickSlice(7, () => draws.shift() as number), 4);
});

test('every slice gives the same voucher, and every picture exists', () => {
  assert.equal(new Set(DISH_WHEEL.slices.map((slice) => slice.voucher.code)).size, 1);
  for (const slice of DISH_WHEEL.slices) assert.ok(existsSync(`public${slice.image}`), slice.id);
});
