import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import test from 'node:test';
import sitemap from '../src/app/sitemap';
import { metadata as emailDayMenuMetadata } from '../src/app/(vi-static)/thuc-don-tu-email/[kcal]/page';
import {
  EMAIL_DAY_MENU_DISHES,
  EMAIL_DAY_MENU_KCALS,
  EMAIL_DAY_MENU_PATH,
  emailDayMenu,
} from '../src/lib/email-day-menu';
import {
  MEAL_PLAN_ADD_ONS,
  MEAL_PLAN_BREAKFASTS,
  MEAL_PLAN_EXAMPLE_KCAL,
  MEAL_PLAN_MAINS,
  MEAL_PLAN_PATH,
  buildMealPlan,
} from '../src/lib/meal-plan';

const root = join(__dirname, '..');
const nextConfig = createRequire(__filename)('../next.config.js');

test('every dish has a portion in plain words and its picture exists', () => {
  const ids = [...MEAL_PLAN_BREAKFASTS, ...MEAL_PLAN_MAINS, ...MEAL_PLAN_ADD_ONS].map((dish) => dish.id);
  assert.deepEqual(Object.keys(EMAIL_DAY_MENU_DISHES).sort(), [...ids].sort());
  for (const id of ids) {
    const { serving, image } = EMAIL_DAY_MENU_DISHES[id];
    assert.doesNotMatch(serving, /bài|USDA|mốc|Long Châu|Pharmacity|Viện/);
    if (image) assert.ok(existsSync(join(root, 'public/thuc-don', `${image}.webp`)), image);
  }
});

test('the portion keeps the weights published with the dish', () => {
  for (const dish of [...MEAL_PLAN_BREAKFASTS, ...MEAL_PLAN_MAINS, ...MEAL_PLAN_ADD_ONS]) {
    const weights = dish.serving.match(/\d+ g/g) ?? [];
    for (const weight of weights) assert.ok(EMAIL_DAY_MENU_DISHES[dish.id].serving.includes(weight), `${dish.id}: ${weight}`);
  }
});

test('the day is the one the menu page shows for the same level', () => {
  for (const kcal of EMAIL_DAY_MENU_KCALS) assert.deepEqual(emailDayMenu(String(kcal)), buildMealPlan(kcal));
  for (const raw of ['', 'abc', '999', '6001', '1500.5']) {
    assert.deepEqual(emailDayMenu(raw), buildMealPlan(MEAL_PLAN_EXAMPLE_KCAL));
  }
});

test('only menu links from our emails lead to the short page', async () => {
  const { beforeFiles, afterFiles, fallback } = await nextConfig.rewrites();
  assert.deepEqual([afterFiles, fallback], [[], []]);
  for (const rule of beforeFiles) {
    assert.equal(rule.source, MEAL_PLAN_PATH);
    assert.deepEqual(rule.has[0], { type: 'query', key: 'utm_source', value: 'email' });
    assert.ok(rule.destination.startsWith(`${EMAIL_DAY_MENU_PATH}/`));
  }
  const level = new RegExp(`^${beforeFiles[0].has[1].value}$`);
  for (const kcal of ['1000', '1248', '5999', '6000']) assert.equal(level.exec(kcal)?.groups?.kcal, kcal);
  for (const kcal of ['999', '6001', '7000', '12480', '1500.5', 'abc']) assert.equal(level.exec(kcal), null, kcal);
});

test('email day menu pages stay noindex and out of the sitemap', () => {
  assert.deepEqual(emailDayMenuMetadata.robots, { index: false, follow: false });
  assert.equal(emailDayMenuMetadata.alternates?.canonical, MEAL_PLAN_PATH);
  const paths = sitemap().map((entry) => new URL(entry.url).pathname);
  assert.equal(
    paths.some((path) => path === EMAIL_DAY_MENU_PATH || path.startsWith(`${EMAIL_DAY_MENU_PATH}/`)),
    false,
  );
});
