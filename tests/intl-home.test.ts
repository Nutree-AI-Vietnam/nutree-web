import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SITE_CONFIG } from '../src/lib/constants';
import { HOME_LANGUAGE_ALTERNATES } from '../src/lib/home-language';
import { INTL_HOME_METADATA, INTL_LANGUAGES, intlLanguageFromPath } from '../src/lib/intl-languages';
import { languageSwitchHref, pageLanguageDependsOnCookie } from '../src/lib/route-locale';
import { homeStructuredData } from '../src/lib/structured-data';
import { getNavHref, translations } from '../src/lib/translations';
import { intlTranslations } from '../src/lib/translations-intl';

const base = process.env.BASE_URL?.replace(/\/$/, '');
const http = { skip: base ? false : 'set BASE_URL to check rendered HTML' } as const;

test('only the listed paths are home pages in another language', () => {
  assert.deepEqual([...INTL_LANGUAGES], ['es', 'fr', 'de', 'ja', 'zh', 'zh-tw', 'ko', 'th', 'id', 'ms', 'ru', 'km', 'my', 'ar']);
  assert.equal(intlLanguageFromPath('/es'), 'es');
  assert.equal(intlLanguageFromPath('/zh/'), 'zh');
  for (const path of ['/', '/en', '/blog', '/es/unknown', '/faq', '/it', null]) {
    assert.equal(intlLanguageFromPath(path), undefined, String(path));
  }
});

test('every home page names every language and the English default', () => {
  assert.deepEqual(HOME_LANGUAGE_ALTERNATES, {
    vi: '/',
    en: '/en',
    es: '/es',
    fr: '/fr',
    de: '/de',
    ja: '/ja',
    zh: '/zh',
    'zh-tw': '/zh-tw',
    ko: '/ko',
    th: '/th',
    id: '/id',
    ms: '/ms',
    ru: '/ru',
    km: '/km',
    my: '/my',
    ar: '/ar',
    'x-default': '/en',
  });
});

test('each language translates the same sections, with the same items, as English', () => {
  const english = translations.en;
  for (const language of INTL_LANGUAGES) {
    const t = intlTranslations[language];
    assert.equal(t.hero.headlines.length, english.hero.headlines.length, language);
    assert.equal(t.howItWorks.steps.length, english.howItWorks.steps.length, language);
    assert.deepEqual(t.features.items.map((item) => item.id), english.features.items.map((item) => item.id), language);
    assert.equal(t.comparison.rows.length, english.comparison.rows.length, language);
    assert.deepEqual(
      t.testimonials.items.map((item) => [item.id, item.author]),
      english.testimonials.items.map((item) => [item.id, item.author]),
      language
    );
    // Section titles mark where the brand name goes, as English does.
    for (const title of [t.howItWorks.title, t.features.title, t.comparison.title, t.testimonials.title]) {
      assert.match(title, /\{Nutree\}/, `${language}: ${title}`);
    }
    assert.notEqual(t.hero.subheadline, english.hero.subheadline, language);
    assert.notEqual(t.cookies.body, english.cookies.body, language);
    // Pages these home pages link to stay English.
    assert.equal(t.faq, english.faq, language);
  }
});

test('the translations make no claim English does not', () => {
  for (const language of INTL_LANGUAGES) {
    const blob = JSON.stringify(intlTranslations[language]) + JSON.stringify(INTL_HOME_METADATA[language]);
    for (const banned of ['#1', '95%', '5000+', '10K', 'K+', '100%', '$', '€', '¥', '￥']) {
      assert.equal(blob.includes(banned), false, `${language} contains ${banned}`);
    }
    assert.doesNotMatch(blob, /gratis|gratuit|kostenlos|無料|免费|免費|무료|ฟรี|percuma|бесплатн|ឥតគិតថ្លៃ|အခမဲ့|مجان/i, `${language} calls something free`);
  }
});

test('links on these pages stay on the page or go to the English site', () => {
  assert.equal(getNavHref('/#features', 'en', '/es'), '/es#features');
  assert.equal(getNavHref('/blog', 'en', '/es'), '/en/blog');
  assert.equal(getNavHref('/#features', 'en'), '/en#features');
  assert.equal(languageSwitchHref('/ja', 'en'), '/en');
  assert.equal(languageSwitchHref('/ja', 'vi'), '/');
  assert.equal(pageLanguageDependsOnCookie('/de'), false);
  // One id-only link for every language: Apple opens it in the visitor's own storefront.
  assert.equal(SITE_CONFIG.stores.appStore, 'https://apps.apple.com/app/id6751159552');
  // No gl= or hl=, so Play shows the visitor's own country.
  assert.equal(SITE_CONFIG.stores.googlePlay, 'https://play.google.com/store/apps/details?id=com.nutreeai.mobile');
});

test('structured data names each page and its language', () => {
  const graph = homeStructuredData('zh')['@graph'] as Array<Record<string, unknown>>;
  const website = graph.find((node) => node['@type'] === 'WebSite');
  const app = graph.find((node) => node['@type'] === 'MobileApplication');
  assert.equal(website?.inLanguage, 'zh-Hans');
  assert.equal(website?.url, 'https://nutreeai.com/zh');
  assert.equal(app?.description, INTL_HOME_METADATA.zh.description);
});

for (const language of INTL_LANGUAGES) {
  test(`/${language} is a complete page in its own language`, http, async () => {
    const response = await fetch(`${base}/${language}`, { redirect: 'manual' });
    assert.equal(response.status, 200);
    const html = await response.text();
    const head = html.slice(0, html.indexOf('</head>'));
    const expectedLang = language === 'zh' ? 'zh-Hans' : language;
    assert.match(html, new RegExp(`<html[^>]*lang="${expectedLang}"`));
    assert.ok(head.includes(`<link rel="canonical" href="https://nutreeai.com/${language}"`), 'canonical');
    for (const code of ['vi', 'en', ...INTL_LANGUAGES, 'x-default']) {
      assert.ok(head.includes(`hrefLang="${code}"`), `hreflang ${code}`);
    }
    assert.ok(head.includes(INTL_HOME_METADATA[language].title.replace(/&/g, '&amp;')), 'title');
    assert.ok(html.includes(intlTranslations[language].hero.primaryCta), 'hero call to action');
    assert.equal(html.includes(translations.en.hero.subheadline), false, 'no English hero text');
    assert.ok(html.includes(`href="/${language}#features"`), 'section links stay on the page');
  });
}

test('an unlisted language path is not a page', http, async () => {
  const response = await fetch(`${base}/it`, { redirect: 'manual' });
  assert.equal(response.status, 404);
});
