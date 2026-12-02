import assert from 'node:assert/strict';
import { test } from 'node:test';
import { postPageTitle } from '../src/lib/seo';

test('a post title carries the brand only while the whole title fits in search results', () => {
  assert.equal(postPageTitle('Pho calories: what is in a bowl'), 'Pho calories: what is in a bowl | Nutree');
  const long = 'Bún chả bao nhiêu calo? Bảng calo từng phần trong 1 suất';
  assert.equal(postPageTitle(long), long);
  const exact = 'x'.repeat(51);
  assert.equal(postPageTitle(exact), `${exact} | Nutree`);
  assert.equal(postPageTitle(`${exact}x`), `${exact}x`);
});
