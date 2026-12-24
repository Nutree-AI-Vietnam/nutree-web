import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import {
  DISH_WHEEL,
  SPIN_MS,
  VOUCHER_WHEEL,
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

test('spinning again is offered only when every slice gives the same voucher', () => {
  for (const set of [DISH_WHEEL, VOUCHER_WHEEL]) {
    const codes = new Set(set.slices.map((slice) => slice.voucher.code));
    assert.equal(set.respin, codes.size === 1);
  }
});

test('the odds line matches the slices, and every picture exists', () => {
  const at = (code: string) => VOUCHER_WHEEL.slices.filter((slice) => slice.voucher.code === code).length;
  assert.equal(VOUCHER_WHEEL.odds.startsWith(`${at('QUAY399')} ô 399.000đ, ${at('QUAY299')} ô 299.000đ`), true);
  for (const slice of DISH_WHEEL.slices) assert.ok(existsSync(`public${slice.image}`), slice.id);
});
