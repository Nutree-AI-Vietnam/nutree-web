import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppCta } from '../src/components/blog/AppCta';
import { BlogCta } from '../src/components/blog/BlogCta';
import { DishCalorieBuilder } from '../src/components/blog/DishCalorieBuilder';
import { HomePage } from '../src/components/home/HomePage';
import { FinalCTA } from '../src/components/sections/FinalCTA';
import { HeroV2 } from '../src/components/sections/Hero';
import { BmiCalculatorPage } from '../src/components/tools/BmiCalculatorPage';
import { MealPlanPage } from '../src/components/tools/MealPlanPage';
import { SleepCalculatorPage } from '../src/components/tools/SleepCalculatorPage';
import { TdeeCalculatorPage } from '../src/components/tools/TdeeCalculatorPage';
import { CALCULATOR_DOWNLOAD_CTA } from '../src/lib/calculator-download-cta';
import { CALCULATOR_LANGUAGES } from '../src/lib/calculator-tools';
import { SITE_CONFIG } from '../src/lib/constants';
import { MEAL_PLAN_COPY } from '../src/lib/meal-plan-content';
import { hrefsFromHtml, parseLink } from './quiz-link';
import {
  localeFromDocumentLang,
  pageTypeFromPathname,
  placementFromAnchor,
  type PlacementNode,
} from '../src/lib/store-click';

const APP_STORE = SITE_CONFIG.stores.appStore;
const GOOGLE_PLAY = SITE_CONFIG.stores.googlePlay;
const QUIZ_HOST = new URL(SITE_CONFIG.quizUrl).hostname;

function htmlHasQuizHost(html: string): boolean {
  return hrefsFromHtml(html).some((href) => parseLink(href.replace(/&amp;/g, '&'))?.hostname === QUIZ_HOST);
}

function idsFromHtml(html: string): string[] {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
}

function assertUniqueIds(html: string, label: string) {
  const ids = idsFromHtml(html);
  assert.equal(new Set(ids).size, ids.length, `${label} duplicate ids: ${ids.join(', ')}`);
}

function storeAnchors(html: string): string[] {
  return [...html.matchAll(/<a\b[^>]*>/g)]
    .map((match) => match[0])
    .filter((tag) => tag.includes(APP_STORE) || tag.includes(GOOGLE_PLAY));
}

function assertStoreCtas(html: string, placement: string, label: string) {
  const anchors = storeAnchors(html);
  assert.ok(
    anchors.some((tag) => tag.includes(APP_STORE)),
    `${label} missing App Store link`,
  );
  assert.ok(
    anchors.some((tag) => tag.includes(GOOGLE_PLAY)),
    `${label} missing Google Play link`,
  );
  for (const tag of anchors) {
    assert.match(tag, new RegExp(`data-cta-placement="${placement}"`), `${label} placement`);
  }
  assert.equal(htmlHasQuizHost(html), false, `${label} still links to the quiz`);
}

function assertStorePlacements(html: string, placement: string, label: string) {
  const anchors = storeAnchors(html);
  assert.ok(
    anchors.some((tag) => tag.includes(APP_STORE)),
    `${label} missing App Store link`,
  );
  assert.ok(
    anchors.some((tag) => tag.includes(GOOGLE_PLAY)),
    `${label} missing Google Play link`,
  );
  for (const tag of anchors) {
    assert.match(tag, new RegExp(`data-cta-placement="${placement}"`), `${label} placement`);
  }
}

function fakeAnchor(matches: Record<string, string | null>): PlacementNode {
  return {
    closest(selector: string) {
      if (!(selector in matches)) return null;
      const value = matches[selector];
      return {
        getAttribute(name: string) {
          return name === 'data-cta-placement' ? value : null;
        },
      };
    },
  };
}

test('calculator section headings keep stable English ids and no duplicates', () => {
  const bmiVi = renderToStaticMarkup(createElement(BmiCalculatorPage, { language: 'vi' }));
  for (const id of ['how-it-works', 'limits', 'faq', 'download-app', 'calculator-sources', 'calculator-disclaimer']) {
    assert.match(bmiVi, new RegExp(`id="${id}"`), `bmi vi ${id}`);
  }
  assert.match(bmiVi, /id="how-it-works"[^>]*scroll-mt-6|scroll-mt-6[^>]*id="how-it-works"/);
  assertUniqueIds(bmiVi, 'bmi vi');

  const sleepEn = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'en' }));
  for (const id of ['how-it-works', 'limits', 'faq', 'download-app']) {
    assert.match(sleepEn, new RegExp(`id="${id}"`), `sleep en ${id}`);
  }
  assertUniqueIds(sleepEn, 'sleep en');

  const tdeeVi = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'vi' }));
  for (const id of [
    'what-it-means',
    'how-it-works',
    'activity-levels',
    'worked-example',
    'bang-tdee-tham-khao',
    'how-to-use',
    'limits',
    'faq',
    'next-steps',
    'download-app',
    'calculator-sources',
  ]) {
    assert.match(tdeeVi, new RegExp(`id="${id}"`), `tdee vi ${id}`);
  }
  assert.match(tdeeVi, /id="bang-tdee-tham-khao"[^>]*scroll-mt-6|scroll-mt-6[^>]*id="bang-tdee-tham-khao"/);
  assertUniqueIds(tdeeVi, 'tdee vi');

  const tdeeEn = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'en' }));
  for (const id of [
    'what-it-means',
    'how-it-works',
    'activity-levels',
    'worked-example',
    'how-to-use',
    'limits',
    'faq',
    'next-steps',
    'download-app',
    'calculator-sources',
  ]) {
    assert.match(tdeeEn, new RegExp(`id="${id}"`), `tdee en ${id}`);
  }
  assertUniqueIds(tdeeEn, 'tdee en');

  const mealPlan = renderToStaticMarkup(createElement(MealPlanPage));
  for (const id of ['how-it-works', 'limits', 'faq', 'download-app', 'meal-plan-sources', 'related-tools']) {
    assert.match(mealPlan, new RegExp(`id="${id}"`), `meal plan ${id}`);
  }
  assertUniqueIds(mealPlan, 'meal plan');
});

test('blog and calculator CTAs use store badges with placement and no quiz button', () => {
  const bmi = renderToStaticMarkup(createElement(BmiCalculatorPage, { language: 'en' }));
  assertStoreCtas(bmi, 'calculator_sidebar', 'bmi sidebar');

  const tdee = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'vi' }));
  assertStoreCtas(tdee, 'calculator_sidebar', 'tdee sidebar');

  const mealPlan = renderToStaticMarkup(createElement(MealPlanPage));
  assertStoreCtas(mealPlan, 'calculator_sidebar', 'meal plan sidebar');

  const appCta = renderToStaticMarkup(createElement(AppCta, { locale: 'en' }));
  assertStoreCtas(appCta, 'blog_mid', 'AppCta');

  const blogEnd = renderToStaticMarkup(createElement(BlogCta, { locale: 'vi', placement: 'blog_end' }));
  assertStoreCtas(blogEnd, 'blog_end', 'BlogCta post');

  const blogListing = renderToStaticMarkup(
    createElement(BlogCta, { locale: 'en', placement: 'blog_listing_end' }),
  );
  assertStoreCtas(blogListing, 'blog_listing_end', 'BlogCta listing');

  const dish = renderToStaticMarkup(
    createElement(DishCalorieBuilder, {
      dish: 'Phở bò',
      base: '1 tô',
      baseKcal: '450',
      items: 'Thịt bò|80|10,0,4|1',
      locale: 'vi',
    }),
  );
  assertStoreCtas(dish, 'dish_builder', 'DishCalorieBuilder');
});

test('calculator download CTA copy invites the app without calling it free', () => {
  const banned = /free|miễn phí|gratis|gratuit|kostenlos|無料|免费|免費/i;
  for (const language of CALCULATOR_LANGUAGES) {
    const copy = CALCULATOR_DOWNLOAD_CTA[language];
    assert.ok(copy.title && copy.text && copy.button, language);
    assert.doesNotMatch(`${copy.title} ${copy.text} ${copy.button}`, banned, language);
  }
  assert.doesNotMatch(
    `${MEAL_PLAN_COPY.cta.title} ${MEAL_PLAN_COPY.cta.text} ${MEAL_PLAN_COPY.cta.button}`,
    banned,
  );
});

test('store click helpers derive page_type, placement and locale', () => {
  assert.equal(pageTypeFromPathname('/blog'), 'blog');
  assert.equal(pageTypeFromPathname('/blog/macro-la-gi'), 'blog');
  assert.equal(pageTypeFromPathname('/en/blog'), 'blog');
  assert.equal(pageTypeFromPathname('/ja/blog/protein'), 'blog');
  assert.equal(pageTypeFromPathname('/zh-tw/blog'), 'other');

  assert.equal(pageTypeFromPathname('/tinh-tdee'), 'calculator');
  assert.equal(pageTypeFromPathname('/en/tdee-calculator'), 'calculator');
  assert.equal(pageTypeFromPathname('/ja/bmi-calculator/'), 'calculator');
  assert.equal(pageTypeFromPathname('/cong-cu'), 'calculator');
  assert.equal(pageTypeFromPathname('/en/tools'), 'calculator');
  assert.equal(pageTypeFromPathname('/tools'), 'calculator');
  assert.equal(pageTypeFromPathname('/thuc-don-giam-can'), 'calculator');

  assert.equal(pageTypeFromPathname('/'), 'home');
  assert.equal(pageTypeFromPathname('/en'), 'home');
  assert.equal(pageTypeFromPathname('/es'), 'home');
  assert.equal(pageTypeFromPathname('/ja/'), 'home');
  assert.equal(pageTypeFromPathname('/zh-tw'), 'home');
  assert.equal(pageTypeFromPathname('/faq'), 'other');
  assert.equal(pageTypeFromPathname('/es/tdee-calculator'), 'calculator');
  assert.equal(pageTypeFromPathname('/es/blog'), 'blog');

  assert.equal(
    placementFromAnchor(
      fakeAnchor({
        '[data-cta-placement]': 'calculator_sidebar',
        header: 'header',
      }),
    ),
    'calculator_sidebar',
  );
  assert.equal(placementFromAnchor(fakeAnchor({ header: null })), 'header');
  assert.equal(placementFromAnchor(fakeAnchor({ footer: null })), 'footer');
  assert.equal(placementFromAnchor(fakeAnchor({})), 'unknown');

  assert.equal(localeFromDocumentLang('en'), 'en');
  assert.equal(localeFromDocumentLang(''), 'vi');
  assert.equal(localeFromDocumentLang(undefined), 'vi');
});

test('homepage store badges use home placements and keep quiz CTAs', () => {
  const hero = renderToStaticMarkup(createElement(HeroV2));
  assertStorePlacements(hero, 'home_hero', 'home hero');
  assert.equal(htmlHasQuizHost(hero), true, 'home hero still links to the quiz');

  const bottom = renderToStaticMarkup(createElement(FinalCTA, { storePlacement: 'home_bottom' }));
  assertStorePlacements(bottom, 'home_bottom', 'home bottom');
  assert.equal(htmlHasQuizHost(bottom), true, 'home bottom still links to the quiz');

  const home = renderToStaticMarkup(createElement(HomePage, { language: 'vi' }));
  const homeEs = renderToStaticMarkup(createElement(HomePage, { language: 'es' }));
  for (const [html, label] of [
    [home, 'vi home'],
    [homeEs, 'es home'],
  ] as const) {
    const anchors = storeAnchors(html);
    assert.ok(anchors.some((tag) => tag.includes('data-cta-placement="home_hero"')), `${label} hero placement`);
    assert.ok(anchors.some((tag) => tag.includes('data-cta-placement="home_bottom"')), `${label} bottom placement`);
    assert.ok(anchors.some((tag) => tag.includes('data-cta-placement="home_social"')), `${label} social placement`);
    assert.equal(
      anchors.some((tag) => !/data-cta-placement="(home_hero|home_bottom|home_social)"/.test(tag)),
      false,
      `${label} unexpected store placement`,
    );
    assert.equal(htmlHasQuizHost(html), true, `${label} still links to the quiz`);
    assertUniqueIds(html, label);
  }

  const scannerBottom = renderToStaticMarkup(
    createElement(FinalCTA, { storePlacement: 'scanner_bottom', storePrimary: true }),
  );
  const scannerAnchors = storeAnchors(scannerBottom);
  assert.ok(scannerAnchors.length >= 2, 'scanner FinalCTA still shows store badges');
  for (const tag of scannerAnchors) {
    assert.equal(tag.includes('data-cta-placement="home_bottom"'), false, 'scanner FinalCTA is not tagged as home');
    assert.match(tag, /data-cta-placement="scanner_bottom"/);
  }
  assert.equal(htmlHasQuizHost(scannerBottom), false, 'scanner FinalCTA does not link to the quiz');
});
