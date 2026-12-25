import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import {
  CODE_PENDING_MESSAGE,
  DISH_WHEEL,
  SPIN_CODES,
  SPIN_COUNT_KEY,
  SPIN_MS,
  angleAt,
  deviceFromUserAgent,
  pickSlice,
  pickSliceForTier,
  priceFor,
  readSpinCount,
  sliceAt,
  sourceFromSearch,
  stopAngle,
  tierForSpinNumber,
  wheelAppLink,
  writeSpinCount,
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

test('spin 1 is the 399k tier; spin 2 and later stay on 299k', () => {
  assert.equal(tierForSpinNumber(1), 'first');
  assert.equal(tierForSpinNumber(2), 'second');
  assert.equal(tierForSpinNumber(3), 'second');
  assert.equal(tierForSpinNumber(99), 'second');
});

test('half the dishes carry each prize, and no label shows a price', () => {
  const prices = new Set(DISH_WHEEL.slices.map((slice) => slice.voucher.price.ios));
  assert.deepEqual(prices, new Set(['399.000đ', '299.000đ']));
  for (const slice of DISH_WHEEL.slices) assert.doesNotMatch(slice.label, /\d/);
  assert.equal(DISH_WHEEL.slices.filter((slice) => slice.voucher.tier === 'first').length, 4);
  assert.equal(DISH_WHEEL.slices.filter((slice) => slice.voucher.tier === 'second').length, 4);
});

test('pickSliceForTier only lands on a matching prize segment', () => {
  for (const tier of ['first', 'second'] as const) {
    for (let step = 0; step < 4; step += 1) {
      const index = pickSliceForTier(DISH_WHEEL.slices, tier, () => step / 4);
      assert.equal(DISH_WHEEL.slices[index]?.voucher.tier, tier);
      assert.equal(DISH_WHEEL.slices[index]?.voucher.price.ios, tier === 'first' ? '399.000đ' : '299.000đ');
    }
  }
});

test('each prize carries the code and app link for its own price', () => {
  assert.ok(CODE_PENDING_MESSAGE.length > 0);
  for (const slice of DISH_WHEEL.slices) {
    const code = slice.voucher.price.ios === '399.000đ' ? 'QUAY399' : 'QUAY299';
    assert.equal(slice.voucher.code, code);
    assert.equal(slice.voucher.code, SPIN_CODES[slice.voucher.tier]);
    assert.equal(
      wheelAppLink(slice.voucher.code),
      `https://nutree-ai.firebaseapp.com/promo?code=${code}&source=web_vongquay`,
    );
    assert.ok(existsSync(`public${slice.image}`), slice.id);
  }
});

test('only visitors from our emails get the email source in the app link', () => {
  const link = (search: string) => wheelAppLink('QUAY399', sourceFromSearch(search));
  assert.match(link('?utm_source=email&utm_campaign=vong_quay'), /code=QUAY399&source=email_tet_vongquay$/);
  for (const search of ['', '?utm_source=tiktok', '?utm_medium=email']) {
    assert.match(link(search), /code=QUAY399&source=web_vongquay$/);
  }
});

test('each phone sees the price its own store charges', () => {
  const android = deviceFromUserAgent('Mozilla/5.0 (Linux; Android 15; SM-S921B) Chrome/140 Mobile');
  const ios = deviceFromUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X)');
  const other = deviceFromUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)');
  for (const { voucher } of DISH_WHEEL.slices) {
    const [onIos, onAndroid] =
      voucher.tier === 'first' ? ['399.000đ', '359.000đ'] : ['299.000đ', '269.000đ'];
    assert.deepEqual(priceFor(voucher, ios), { price: onIos });
    assert.deepEqual(priceFor(voucher, android), { price: onAndroid });
    assert.equal(priceFor(voucher, other).price, onIos);
    assert.ok(priceFor(voucher, other).note?.includes(onAndroid));
  }
});

test('the old single-code copy lines are gone', () => {
  assert.equal(DISH_WHEEL.intro, undefined);
  assert.equal(DISH_WHEEL.odds, undefined);
});

test('spin count persists through a storage-like object', () => {
  const store = new Map<string, string>();
  const storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
  assert.equal(readSpinCount(storage), 0);
  writeSpinCount(storage, 1);
  assert.equal(store.get(SPIN_COUNT_KEY), '1');
  assert.equal(readSpinCount(storage), 1);
  writeSpinCount(storage, 2);
  assert.equal(readSpinCount(storage), 2);
  writeSpinCount(storage, 3);
  assert.equal(readSpinCount(storage), 3);
});
