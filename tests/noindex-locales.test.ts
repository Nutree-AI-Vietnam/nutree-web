import assert from 'node:assert/strict';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { SITE_CONFIG } from '../src/lib/constants';
import { HOME_LANGUAGE_ALTERNATES } from '../src/lib/home-language';
import { HOME_LANGUAGE_LINKS } from '../src/lib/intl-languages';
import {
  isNoindexLocalePath,
  NOINDEX_LOCALES,
  NOINDEX_ROBOTS,
} from '../src/lib/noindex-locales';
import { languageSwitchHref } from '../src/lib/route-locale';
import { createPageMetadata } from '../src/lib/seo';
import { TDEE_LANGUAGE_ALTERNATES } from '../src/lib/tdee-content';

function pathOf(url: string): string {
  return url.startsWith(SITE_CONFIG.url) ? url.slice(SITE_CONFIG.url.length) || '/' : url;
}

test('zh-tw and Arabic stay indexed while simplified Chinese and the other low-value locales do not', () => {
  assert.deepEqual([...NOINDEX_LOCALES], ['km', 'my', 'zh', 'de']);
  assert.equal((NOINDEX_LOCALES as readonly string[]).includes('ar'), false);
  assert.equal(isNoindexLocalePath('/zh'), true);
  assert.equal(isNoindexLocalePath('/zh/'), true);
  assert.equal(isNoindexLocalePath('/zh/tdee-calculator'), true);
  assert.equal(isNoindexLocalePath('/zh-tw'), false);
  assert.equal(isNoindexLocalePath('/zh-tw/tdee-calculator'), false);
  assert.equal(isNoindexLocalePath('/ar'), false);
  assert.equal(isNoindexLocalePath('/ar/tdee-calculator'), false);
  assert.equal(isNoindexLocalePath('/'), false);
  assert.equal(isNoindexLocalePath('/en'), false);
  assert.equal(isNoindexLocalePath('/tinh-tdee'), false);
});

test('indexed pages keep hreflang for the other indexed locales and x-default on English', () => {
  for (const alternates of [HOME_LANGUAGE_ALTERNATES, TDEE_LANGUAGE_ALTERNATES]) {
    for (const code of NOINDEX_LOCALES) assert.equal(alternates[code], undefined, code);
    assert.ok(alternates.vi);
    assert.ok(alternates.en);
    assert.ok(alternates.es);
    assert.ok(alternates.ja);
    assert.ok(alternates.ar);
    assert.ok(alternates['zh-tw']);
    assert.equal(alternates['x-default'], alternates.en);
  }
  assert.equal(HOME_LANGUAGE_ALTERNATES['x-default'], '/en');
  assert.equal(TDEE_LANGUAGE_ALTERNATES['x-default'], '/en/tdee-calculator');
  assert.equal(TDEE_LANGUAGE_ALTERNATES.vi, '/tinh-tdee');
});

test('a noindexed page is noindex,follow and keeps its own canonical', () => {
  for (const path of ['/km', '/km/tdee-calculator', '/zh', '/de', '/my/blog']) {
    const meta = createPageMetadata({
      title: 'Nutree',
      description: 'Nutrition assistant',
      path,
      languages: { en: '/en', vi: '/', de: '/de', zh: '/zh', 'zh-tw': '/zh-tw', 'x-default': '/en' },
    });
    assert.deepEqual(meta.robots, NOINDEX_ROBOTS, path);
    assert.equal(meta.alternates?.canonical, path);
    const languages = meta.alternates?.languages as Record<string, string>;
    assert.equal(languages.de, undefined);
    assert.equal(languages.zh, undefined);
    assert.equal(languages['zh-tw'], '/zh-tw');
    assert.equal(languages['x-default'], '/en');
  }
  const home = createPageMetadata({
    title: 'Nutree',
    description: 'Nutrition assistant',
    path: '/',
    languages: HOME_LANGUAGE_ALTERNATES,
  });
  assert.equal(home.robots, undefined);
  assert.equal(home.alternates?.canonical, '/');
});

test('the sitemap has no URL and no hreflang for a noindexed locale', () => {
  const entries = sitemap();
  assert.ok(entries.length > 100);
  for (const entry of entries) {
    assert.equal(isNoindexLocalePath(pathOf(entry.url)), false, entry.url);
    for (const href of Object.values(entry.alternates?.languages ?? {})) {
      assert.equal(isNoindexLocalePath(pathOf(String(href))), false, `${entry.url} -> ${href}`);
    }
  }
  assert.ok(entries.some((entry) => entry.url === `${SITE_CONFIG.url}/`));
  assert.ok(entries.some((entry) => entry.url === `${SITE_CONFIG.url}/en`));
  assert.ok(entries.some((entry) => entry.url === `${SITE_CONFIG.url}/tinh-tdee`));
  assert.ok(entries.some((entry) => entry.url === `${SITE_CONFIG.url}/zh-tw`));
  assert.ok(entries.some((entry) => entry.url === `${SITE_CONFIG.url}/ar`));
  assert.ok(entries.some((entry) => entry.url === `${SITE_CONFIG.url}/ar/tdee-calculator`));
  const home = entries.find((entry) => entry.url === `${SITE_CONFIG.url}/`);
  assert.equal(home?.alternates?.languages?.['x-default'], `${SITE_CONFIG.url}/en`);
  assert.equal(home?.alternates?.languages?.['zh-tw'], `${SITE_CONFIG.url}/zh-tw`);
});

test('the language switcher still opens the noindexed locales', () => {
  for (const code of NOINDEX_LOCALES) {
    assert.ok(HOME_LANGUAGE_LINKS.some((link) => link.code === code && link.href === `/${code}`), code);
  }
  assert.equal(languageSwitchHref('/de/tdee-calculator', 'vi'), '/tinh-tdee');
  assert.equal(languageSwitchHref('/ar', 'en'), '/en');
  assert.equal(languageSwitchHref('/zh/faq', 'vi'), '/faq');
  assert.equal(languageSwitchHref('/km', 'en'), '/en');
});
