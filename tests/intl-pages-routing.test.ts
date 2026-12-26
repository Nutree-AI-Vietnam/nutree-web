import assert from 'node:assert/strict';
import { test } from 'node:test';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
import { isNoindexLocale, NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { PAGE_FAMILIES, pageFamilyAlternates, pageFamilyFromPath, pageFamilyPath } from '../src/lib/intl-page-paths';
import { languageAlternatesFor, localizedPublicHref, PRIVACY_LANGUAGE_ALTERNATES } from '../src/lib/privacy-path';
import sitemap from '../src/app/sitemap';
import { getRouteLocale, languageSwitchHref, pageLanguageDependsOnCookie } from '../src/lib/route-locale';

test('the new sub-pages belong to their language, other deeper paths do not', () => {
  for (const family of PAGE_FAMILIES) assert.equal(intlLanguageFromPath(`/es/${family}`), 'es');
  assert.equal(intlLanguageFromPath('/zh/faq/'), 'zh');
  assert.equal(intlLanguageFromPath('/ja/tdee-calculator'), 'ja');
  assert.equal(intlLanguageFromPath('/es'), 'es');
  // Every intl language owns its blog; any other deeper path is not a page.
  assert.equal(intlLanguageFromPath('/es/blog'), 'es');
  assert.equal(intlLanguageFromPath('/es/blogger'), undefined);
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

test('hreflang for a paired page lists indexed languages and keeps the Vietnamese x-default', () => {
  const alternates = languageAlternatesFor('/privacy');
  assert.deepEqual(alternates, {
    vi: '/privacy',
    en: '/en/privacy',
    es: '/es/privacy',
    fr: '/fr/privacy',
    ja: '/ja/privacy',
    'zh-tw': '/zh-tw/privacy',
    ko: '/ko/privacy',
    th: '/th/privacy',
    id: '/id/privacy',
    ms: '/ms/privacy',
    ru: '/ru/privacy',
    ar: '/ar/privacy',
    'x-default': '/privacy',
  });
  const paired: Record<string, string> = alternates;
  for (const code of NOINDEX_LOCALES) assert.equal(paired[code], undefined, code);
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

const NEW_FAMILIES = ['why', 'research', 'contact'] as const;
const LANGUAGES = ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh', 'zh-tw', 'ko', 'th', 'id', 'ms', 'ru', 'km', 'my', 'ar'] as const;

test('Why Nutree, Science & Sources and Contact are page families in every language', () => {
  for (const family of NEW_FAMILIES) {
    assert.ok(PAGE_FAMILIES.includes(family), family);
    assert.deepEqual(pageFamilyAlternates(family), {
      vi: `/${family}`,
      en: `/en/${family}`,
      es: `/es/${family}`,
      fr: `/fr/${family}`,
      ja: `/ja/${family}`,
      'zh-tw': `/zh-tw/${family}`,
      ko: `/ko/${family}`,
      th: `/th/${family}`,
      id: `/id/${family}`,
      ms: `/ms/${family}`,
      ru: `/ru/${family}`,
      ar: `/ar/${family}`,
      'x-default': `/${family}`,
    });
    for (const language of LANGUAGES) {
      const path = pageFamilyPath(family, language);
      assert.deepEqual(pageFamilyFromPath(path), { family, language }, path);
    }
    assert.equal(intlLanguageFromPath(`/ja/${family}`), 'ja');
  }
});

test('the picker keeps the visitor on the same new page, to and from the Vietnamese URL', () => {
  for (const family of NEW_FAMILIES) {
    assert.equal(languageSwitchHref(`/${family}`, 'en'), `/en/${family}`);
    assert.equal(languageSwitchHref(`/en/${family}`, 'vi'), `/${family}`);
    assert.equal(languageSwitchHref(`/en/${family}/`, 'vi'), `/${family}`);
    assert.equal(languageSwitchHref(`/de/${family}`, 'vi'), `/${family}`);
    assert.equal(languageSwitchHref(`/de/${family}`, 'en'), `/en/${family}`);
    assert.equal(languageSwitchHref(`/${family}`, 'vi'), `/${family}`);
    // Footer and picker links for the five languages are the in-language page.
    for (const language of ['es', 'fr', 'de', 'ja', 'zh'] as const) {
      assert.equal(pageFamilyPath(family, language), `/${language}/${family}`);
    }
  }
});

test('English new pages are locked to English, the other four keep their own text', () => {
  for (const family of NEW_FAMILIES) {
    assert.equal(getRouteLocale(`/en/${family}`), 'en');
    assert.equal(getRouteLocale(`/${family}`), undefined);
    assert.equal(getRouteLocale(`/es/${family}`), undefined);
    assert.equal(pageLanguageDependsOnCookie(`/${family}`), true);
    assert.equal(pageLanguageDependsOnCookie(`/en/${family}`), false);
    assert.equal(pageLanguageDependsOnCookie(`/zh/${family}`), false);
    assert.equal(localizedPublicHref(`/${family}`, 'en'), `/en/${family}`);
    assert.equal(localizedPublicHref(`/${family}`, 'vi'), `/${family}`);
  }
});

test('the sitemap lists indexed translations of the new pages, and omits noindexed locales', () => {
  const entries = sitemap();
  const indexed = LANGUAGES.filter((language) => !isNoindexLocale(language));
  for (const family of NEW_FAMILIES) {
    for (const language of indexed.filter((item) => item !== 'vi')) {
      const url = `https://nutreeai.com${pageFamilyPath(family, language)}`;
      const entry = entries.find((item) => item.url === url);
      assert.ok(entry, url);
      assert.deepEqual(
        Object.keys(entry.alternates?.languages ?? {}).sort(),
        [...indexed, 'x-default'].sort()
      );
      assert.equal(entry.alternates?.languages?.['x-default'], `https://nutreeai.com/${family}`);
    }
    for (const language of NOINDEX_LOCALES) {
      const url = `https://nutreeai.com${pageFamilyPath(family, language)}`;
      assert.equal(entries.some((item) => item.url === url), false, url);
    }
    assert.equal(entries.filter((item) => item.url === `https://nutreeai.com/${family}`).length, 1);
  }
});
