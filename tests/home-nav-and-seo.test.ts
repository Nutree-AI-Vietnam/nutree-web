import assert from 'node:assert/strict';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import {
  CALORIE_SCANNER_CONTENT,
  CALORIE_SCANNER_PATH,
  calorieScannerStructuredData,
} from '../src/lib/calorie-scanner-content';
import { getVisibleNavLinks } from '../src/lib/constants';
import { HOME_APP_FEATURE_LIST, HOME_FAQ_CONTENT } from '../src/lib/home-faq-content';
import { INTL_LANGUAGES, type HomeLanguage } from '../src/lib/intl-languages';
import { getRouteLocale, languageSwitchHref, pageLanguageDependsOnCookie } from '../src/lib/route-locale';
import { homeStructuredData } from '../src/lib/structured-data';

const ALL_HOME_LANGUAGES: readonly HomeLanguage[] = ['vi', 'en', ...INTL_LANGUAGES];
const BANNED_SUBSTRINGS = ['#1', '95%', '5000+', '10K', 'K+', '100%', '$', '€', '¥', '￥', '—'];
const FREE_PATTERN = /\b(free|miễn phí|gratis|gratuit|kostenlos|percuma)\b|無料|免费|免費|무료|ฟรี|бесплатн|ឥតគិតថ្លៃ|အခမဲ့|مجان/i;

test('Purchase (/mua-goi) appears in nav only for Vietnamese', () => {
  const viHrefs = getVisibleNavLinks('vi').map((item) => item.href);
  assert.ok(viHrefs.includes('/mua-goi'), 'Vietnamese nav should include /mua-goi');

  for (const lang of ALL_HOME_LANGUAGES) {
    if (lang === 'vi') continue;
    const hrefs = getVisibleNavLinks(lang).map((item) => item.href);
    assert.equal(hrefs.includes('/mua-goi'), false, `${lang} nav must hide /mua-goi`);
  }
});

test('Homepage FAQ content and feature lists stay compliant across every language', () => {
  for (const lang of ALL_HOME_LANGUAGES) {
    const faq = HOME_FAQ_CONTENT[lang];
    assert.ok(faq.items.length >= 4, `${lang} should expose at least 4 FAQ items`);
    assert.ok(HOME_APP_FEATURE_LIST[lang].length >= 5, `${lang} should expose featureList items`);

    const blob = JSON.stringify(faq) + JSON.stringify(HOME_APP_FEATURE_LIST[lang]);
    for (const banned of BANNED_SUBSTRINGS) {
      assert.equal(blob.includes(banned), false, `${lang} contains banned token ${banned}`);
    }
    assert.doesNotMatch(blob, FREE_PATTERN, `${lang} contains banned free-tier phrasing`);
  }
});

test('homeStructuredData includes rich MobileApplication and matching FAQPage for every language', () => {
  for (const lang of ALL_HOME_LANGUAGES) {
    const graph = homeStructuredData(lang)['@graph'] as Array<Record<string, unknown>>;
    const app = graph.find((node) => node['@type'] === 'MobileApplication');
    const faq = graph.find((node) => node['@type'] === 'FAQPage');

    assert.ok(app, `${lang} missing MobileApplication node`);
    assert.equal(app.applicationSubCategory, 'AI Calorie Scanner & Nutrition Assistant');
    assert.ok(Array.isArray(app.featureList) && app.featureList.length >= 5, `${lang} missing featureList`);

    assert.ok(faq, `${lang} missing FAQPage node`);
    const entities = faq.mainEntity as Array<{ name: string }>;
    assert.deepEqual(
      entities.map((entry) => entry.name),
      HOME_FAQ_CONTENT[lang].items.map((item) => item.question),
      `${lang} FAQPage JSON-LD must match visible FAQ questions 1:1`
    );
  }
});

test('AI calorie scanner landing pages route, switch locales, stay compliant, and publish rich schema', () => {
  assert.equal(getRouteLocale(CALORIE_SCANNER_PATH.vi), 'vi');
  assert.equal(getRouteLocale(CALORIE_SCANNER_PATH.en), 'en');
  assert.equal(pageLanguageDependsOnCookie(CALORIE_SCANNER_PATH.vi), false);
  assert.equal(pageLanguageDependsOnCookie(CALORIE_SCANNER_PATH.en), false);
  assert.equal(languageSwitchHref(CALORIE_SCANNER_PATH.vi, 'en'), CALORIE_SCANNER_PATH.en);
  assert.equal(languageSwitchHref(CALORIE_SCANNER_PATH.en, 'vi'), CALORIE_SCANNER_PATH.vi);
  assert.equal(languageSwitchHref(CALORIE_SCANNER_PATH.es, 'en'), CALORIE_SCANNER_PATH.en);
  assert.equal(languageSwitchHref(CALORIE_SCANNER_PATH.es, 'vi'), CALORIE_SCANNER_PATH.vi);
  assert.equal(pageLanguageDependsOnCookie(CALORIE_SCANNER_PATH.es), false);

  for (const locale of ['vi', 'en', 'es'] as const) {
    const copy = CALORIE_SCANNER_CONTENT[locale];
    const blob = JSON.stringify(copy);
    for (const banned of BANNED_SUBSTRINGS) {
      assert.equal(blob.includes(banned), false, `${locale} scanner page contains banned token ${banned}`);
    }
    assert.doesNotMatch(blob, FREE_PATTERN, `${locale} scanner page contains banned free-tier phrasing`);

    const graph = calorieScannerStructuredData(locale)['@graph'] as Array<Record<string, unknown>>;
    assert.ok(graph.find((node) => node['@type'] === 'BreadcrumbList'));
    assert.ok(graph.find((node) => node['@type'] === 'MobileApplication'));
    assert.ok(graph.find((node) => node['@type'] === 'HowTo'));
    const faq = graph.find((node) => node['@type'] === 'FAQPage');
    assert.ok(faq);
    const entities = faq.mainEntity as Array<{ name: string }>;
    assert.deepEqual(
      entities.map((entry) => entry.name),
      copy.faqItems.map((item) => item.question)
    );
  }

  const entries = sitemap();
  const viEntry = entries.find((entry) => entry.url === `https://nutreeai.com${CALORIE_SCANNER_PATH.vi}`);
  const enEntry = entries.find((entry) => entry.url === `https://nutreeai.com${CALORIE_SCANNER_PATH.en}`);
  const esEntry = entries.find((entry) => entry.url === `https://nutreeai.com${CALORIE_SCANNER_PATH.es}`);
  assert.ok(viEntry, 'sitemap missing /app-scan-calo');
  assert.ok(enEntry, 'sitemap missing /en/ai-calorie-scanner');
  assert.ok(esEntry, 'sitemap missing /es/ai-calorie-scanner');
  assert.equal(viEntry.alternates?.languages?.en, `https://nutreeai.com${CALORIE_SCANNER_PATH.en}`);
  assert.equal(viEntry.alternates?.languages?.es, `https://nutreeai.com${CALORIE_SCANNER_PATH.es}`);
  assert.equal(enEntry.alternates?.languages?.vi, `https://nutreeai.com${CALORIE_SCANNER_PATH.vi}`);
  assert.equal(enEntry.alternates?.languages?.es, `https://nutreeai.com${CALORIE_SCANNER_PATH.es}`);
  assert.equal(esEntry.alternates?.languages?.['x-default'], `https://nutreeai.com${CALORIE_SCANNER_PATH.en}`);
  assert.equal(entries.some((entry) => entry.url === 'https://nutreeai.com/es/tools'), true);
});
