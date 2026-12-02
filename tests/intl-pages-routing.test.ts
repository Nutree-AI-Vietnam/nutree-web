import assert from 'node:assert/strict';
import { test } from 'node:test';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
import { PAGE_FAMILIES, pageFamilyAlternates, pageFamilyFromPath, pageFamilyPath } from '../src/lib/intl-page-paths';
import { languageAlternatesFor, PRIVACY_LANGUAGE_ALTERNATES } from '../src/lib/privacy-path';
import { languageSwitchHref } from '../src/lib/route-locale';

test('the new sub-pages belong to their language, other deeper paths do not', () => {
  for (const family of PAGE_FAMILIES) assert.equal(intlLanguageFromPath(`/es/${family}`), 'es');
  assert.equal(intlLanguageFromPath('/zh/faq/'), 'zh');
  assert.equal(intlLanguageFromPath('/ja/tdee-calculator'), 'ja');
  assert.equal(intlLanguageFromPath('/es'), 'es');
  assert.equal(intlLanguageFromPath('/es/blog'), undefined);
  assert.equal(intlLanguageFromPath('/es/privacy/extra'), undefined);
  assert.equal(intlLanguageFromPath('/en/privacy'), undefined);
});

test('an intl sub-page switches to its Vietnamese or English twin', () => {
  assert.equal(languageSwitchHref('/es/privacy', 'vi'), '/privacy');
  assert.equal(languageSwitchHref('/es/privacy', 'en'), '/en/privacy');
  assert.equal(languageSwitchHref('/fr/faq', 'vi'), '/faq');
  assert.equal(languageSwitchHref('/fr/faq', 'en'), '/en/faq');
  assert.equal(languageSwitchHref('/zh/delete-account', 'vi'), '/delete-account');
  assert.equal(languageSwitchHref('/de/cancellation/', 'en'), '/en/cancellation');
  // Existing behaviour stays.
  assert.equal(languageSwitchHref('/de/tdee-calculator', 'vi'), '/tinh-tdee');
  assert.equal(languageSwitchHref('/de/tdee-calculator', 'en'), '/en/tdee-calculator');
  assert.equal(languageSwitchHref('/ja', 'vi'), '/');
  assert.equal(languageSwitchHref('/ja', 'en'), '/en');
});

test('hreflang for a paired page lists all seven languages and keeps the Vietnamese x-default', () => {
  const alternates = languageAlternatesFor('/privacy');
  assert.deepEqual(alternates, {
    vi: '/privacy',
    en: '/en/privacy',
    es: '/es/privacy',
    fr: '/fr/privacy',
    de: '/de/privacy',
    ja: '/ja/privacy',
    zh: '/zh/privacy',
    'x-default': '/privacy',
  });
  assert.deepEqual(PRIVACY_LANGUAGE_ALTERNATES, alternates);
  assert.deepEqual(pageFamilyAlternates('delete-account'), {
    ...Object.fromEntries(Object.entries(alternates).map(([lang, path]) => [lang, path.replace('privacy', 'delete-account')])),
  });
  assert.equal(languageAlternatesFor('/faq')['x-default'], '/faq');
});

test('page family helper reads family and language from a path', () => {
  assert.deepEqual(pageFamilyFromPath('/privacy'), { family: 'privacy', language: 'vi' });
  assert.deepEqual(pageFamilyFromPath('/en/faq'), { family: 'faq', language: 'en' });
  assert.deepEqual(pageFamilyFromPath('/de/terms/'), { family: 'terms', language: 'de' });
  assert.deepEqual(pageFamilyFromPath('/zh/delete-account?x=1'), { family: 'delete-account', language: 'zh' });
  for (const path of ['/', '/en', '/es', '/blog', '/en/blog', '/es/blog', '/es/tdee-calculator', '/tinh-tdee', '/xx/faq', '/es/faq/x', '']) {
    assert.equal(pageFamilyFromPath(path), undefined, path);
  }
  assert.equal(pageFamilyPath('usage', 'vi'), '/usage');
  assert.equal(pageFamilyPath('usage', 'en'), '/en/usage');
  assert.equal(pageFamilyPath('usage', 'ja'), '/ja/usage');
});
