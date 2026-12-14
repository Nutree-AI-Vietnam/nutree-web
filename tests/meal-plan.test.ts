import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { mealPlanRelatedLinks } from '../src/lib/vietnamese-tool-links';
import {
  MEAL_PLAN_ADD_ONS,
  MEAL_PLAN_BREAKFASTS,
  MEAL_PLAN_EXAMPLE_KCAL,
  MEAL_PLAN_KCAL_MAX,
  MEAL_PLAN_KCAL_MIN,
  MEAL_PLAN_MAINS,
  MEAL_PLAN_PATH,
  buildMealPlan,
  parseMealPlanKcal,
} from '../src/lib/meal-plan';
import { MEAL_PLAN_COPY, MEAL_PLAN_SOURCES, mealPlanDishPosts, mealPlanStructuredData } from '../src/lib/meal-plan-content';
import { getRouteLocale, languageSwitchHref, pageLanguageDependsOnCookie } from '../src/lib/route-locale';
import { SITE_CONFIG } from '../src/lib/constants';
import { sourceFilesForSitemapPath } from '../src/lib/sitemap-lastmod';
import { SITEMAP_FILE_DATES } from '../src/lib/sitemap-lastmod-map';
import { NOINDEX_LOCALES } from '../src/lib/noindex-locales';

const ROOT = path.join(import.meta.dirname, '..');
const catalog = [...MEAL_PLAN_BREAKFASTS, ...MEAL_PLAN_MAINS, ...MEAL_PLAN_ADD_ONS];

test('1500, 1800 and 2200 kcal land on a known combination of published servings', () => {
  const plan1500 = buildMealPlan(1500);
  assert.ok(plan1500);
  assert.equal(plan1500.total, 1500);
  assert.equal(plan1500.gap, 0);
  assert.deepEqual(
    plan1500.meals.map((meal) => meal.id),
    ['banh-mi-bo', 'com-tam', 'bun-rieu'],
  );
  assert.equal(plan1500.meals[0].kcal, 408);
  assert.equal(plan1500.meals[1].kcal, 610);
  assert.equal(plan1500.meals[2].kcal, 482);

  const plan1800 = buildMealPlan(1800);
  assert.ok(plan1800);
  assert.equal(plan1800.total, 1800);
  assert.deepEqual(
    plan1800.meals.map((meal) => meal.id),
    ['banh-mi', 'bun-bo', 'hu-tieu-nv', 'com-ga-xoi'],
  );

  const plan2200 = buildMealPlan(2200);
  assert.ok(plan2200);
  assert.equal(plan2200.total, 2200);
  assert.equal(plan2200.gap, 0);
  assert.equal(plan2200.meals.length, 6);
});

test('a plan is one of each meal, unique posts, and the sum of its servings', () => {
  for (let target = MEAL_PLAN_KCAL_MIN; target <= 2500; target += 50) {
    const plan = buildMealPlan(target);
    assert.ok(plan, String(target));
    assert.equal(plan.meals.filter((meal) => meal.slot === 'sang').length, 1, String(target));
    assert.equal(plan.meals.filter((meal) => meal.slot === 'trua').length, 1, String(target));
    assert.equal(plan.meals.filter((meal) => meal.slot === 'toi').length, 1, String(target));
    assert.equal(new Set(plan.meals.map((meal) => meal.id)).size, plan.meals.length, String(target));
    assert.equal(new Set(plan.meals.map((meal) => meal.post)).size, plan.meals.length, String(target));
    assert.equal(
      plan.total,
      plan.meals.reduce((sum, meal) => sum + meal.kcal, 0),
      String(target),
    );
    assert.equal(plan.gap, plan.total - target, String(target));
    for (const meal of plan.meals) {
      const source = catalog.find((dish) => dish.id === meal.id);
      assert.equal(meal.kcal, source?.kcal, meal.id);
      assert.equal(meal.post, source?.post, meal.id);
    }
  }
  const ceiling = buildMealPlan(6000);
  assert.ok(ceiling);
  assert.equal(ceiling.total, 2354);
  assert.equal(ceiling.gap, 2354 - 6000);
});

test('targets outside 1000–6000 and non-integers are rejected', () => {
  assert.equal(buildMealPlan(MEAL_PLAN_KCAL_MIN - 1), null);
  assert.equal(buildMealPlan(MEAL_PLAN_KCAL_MAX + 1), null);
  assert.equal(buildMealPlan(1500.5), null);
  assert.equal(buildMealPlan(Number.NaN), null);
  assert.equal(parseMealPlanKcal(' 1500 '), 1500);
  assert.equal(parseMealPlanKcal('1500.0'), null);
  assert.equal(parseMealPlanKcal(''), null);
  assert.equal(buildMealPlan(MEAL_PLAN_EXAMPLE_KCAL)?.gap, 0);
});

test('every serving cites a calorie post that the page also lists as a source', () => {
  const cited = new Set(MEAL_PLAN_SOURCES.map((source) => source.href));
  for (const post of mealPlanDishPosts()) {
    assert.equal(cited.has(post), true, post);
    assert.equal(post.startsWith('/blog/'), true, post);
  }
  assert.equal(MEAL_PLAN_SOURCES[0].href, 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/');
  assert.equal(catalog.every((dish) => Number.isInteger(dish.kcal) && dish.kcal > 0), true);
});

test('the page is Vietnamese, indexable, and the only new sitemap URL', () => {
  assert.equal(getRouteLocale(MEAL_PLAN_PATH), 'vi');
  assert.equal(pageLanguageDependsOnCookie(MEAL_PLAN_PATH), false);
  assert.equal(languageSwitchHref(MEAL_PLAN_PATH, 'en'), MEAL_PLAN_PATH);
  assert.ok([...MEAL_PLAN_COPY.metaTitle].length <= 60, MEAL_PLAN_COPY.metaTitle);
  assert.ok([...MEAL_PLAN_COPY.metaDescription].length <= 160);
  assert.equal(MEAL_PLAN_COPY.h1.startsWith('Thực đơn giảm cân'), true);
  assert.equal(MEAL_PLAN_COPY.byline, 'Đội ngũ Nutree');
  assert.equal(MEAL_PLAN_COPY.faq.length, 4);
  assert.match(MEAL_PLAN_COPY.limits.text, /không phải lời khuyên y tế/);

  const graph = mealPlanStructuredData()['@graph'] as Array<Record<string, unknown>>;
  assert.equal(graph.some((node) => node['@type'] === 'FAQPage'), true);
  assert.equal(graph.some((node) => node['@type'] === 'Person'), false);
  assert.equal(JSON.stringify(graph).includes('reviewedBy'), false);
  const faq = graph.find((node) => node['@type'] === 'FAQPage');
  const questions = faq?.mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>;
  assert.deepEqual(
    questions.map((item) => item.name),
    MEAL_PLAN_COPY.faq.map((item) => item.question),
  );
  assert.deepEqual(
    questions.map((item) => item.acceptedAnswer.text),
    MEAL_PLAN_COPY.faq.map((item) => item.answer),
  );

  const page = readFileSync(path.join(ROOT, 'src/components/tools/MealPlanPage.tsx'), 'utf8');
  assert.equal(page.includes('Không phải tư vấn y tế'), false);
  assert.equal(page.split('copy.limits.title').length - 1, 1);
  assert.equal(page.includes('reviewedBy'), false);
  assert.equal(page.includes("@type': 'Person'"), false);

  const entries = sitemap();
  const url = `${SITE_CONFIG.url}${MEAL_PLAN_PATH}`;
  const entry = entries.find((item) => item.url === url);
  assert.ok(entry, 'sitemap missing /thuc-don-giam-can');
  assert.equal(entries.filter((item) => item.url === url).length, 1);
  assert.ok(entry.lastModified);
  assert.equal(entry.alternates, undefined);
  for (const item of entries) {
    const locale = new URL(item.url).pathname.split('/')[1];
    assert.equal(NOINDEX_LOCALES.includes(locale as (typeof NOINDEX_LOCALES)[number]), false, item.url);
  }
  const files = sourceFilesForSitemapPath(MEAL_PLAN_PATH);
  assert.deepEqual(files, ['src/lib/meal-plan.ts', 'src/lib/meal-plan-content.ts']);
  assert.ok(files.every((file) => SITEMAP_FILE_DATES[file]), files.join(','));

  const neighbours = mealPlanRelatedLinks();
  assert.equal(neighbours.length, 4);
  assert.deepEqual(
    neighbours.map((link) => link.href),
    ['/tinh-tdee', '/tinh-macro', '/tinh-tham-hut-calo', '/app-scan-calo'],
  );
});
