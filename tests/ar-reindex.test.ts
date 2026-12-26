import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { calculatorAlternates, calculatorPath } from '../src/lib/calculator-tools';
import { editorialDisclosureCopy } from '../src/lib/editorial-disclosure';
import { EMBED_LANDING_LINK_LABEL } from '../src/lib/embed-landing-content';
import { HOME_LANGUAGE_ALTERNATES } from '../src/lib/home-language';
import { INTL_PAGES } from '../src/lib/intl-pages';
import { pageFamilyAlternates } from '../src/lib/intl-page-paths';
import { isNoindexLocale, isNoindexLocalePath, NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { createPageMetadata } from '../src/lib/seo';
import { intlTranslations } from '../src/lib/translations-intl';
import { translations } from '../src/lib/translations';

test('Arabic is not a noindex locale', () => {
  assert.deepEqual([...NOINDEX_LOCALES], ['km', 'my', 'zh', 'de']);
  assert.equal((NOINDEX_LOCALES as readonly string[]).includes('ar'), false);
  assert.equal(isNoindexLocale('ar'), false);
  assert.equal(isNoindexLocalePath('/ar'), false);
  assert.equal(isNoindexLocalePath('/ar/tdee-calculator'), false);
  assert.equal(isNoindexLocalePath('/ar/bmi-calculator'), false);
});

test('/ar pages stay index,follow with their own canonical', () => {
  for (const path of ['/ar', '/ar/tdee-calculator', '/ar/bmi-calculator', '/ar/why']) {
    const meta = createPageMetadata({
      title: 'Nutree',
      description: 'Nutrition assistant',
      path,
      languages: path === '/ar' ? HOME_LANGUAGE_ALTERNATES : calculatorAlternates('tdee'),
    });
    assert.equal(meta.robots, undefined, path);
    assert.equal(meta.alternates?.canonical, path);
  }
});

test('middleware sets X-Robots-Tag only for remaining noindex locale paths', () => {
  const source = readFileSync(new URL('../src/middleware.ts', import.meta.url), 'utf8');
  assert.match(source, /isNoindexLocalePath\(request\.nextUrl\.pathname\)/);
  assert.match(source, /X-Robots-Tag/);
  assert.equal(isNoindexLocalePath('/ar'), false);
  assert.equal(isNoindexLocalePath('/ar/tdee-calculator'), false);
  assert.equal(isNoindexLocalePath('/km'), true);
});

test('the sitemap lists Arabic calculator and home URLs', () => {
  const entries = sitemap();
  for (const path of ['/ar', '/ar/tdee-calculator', '/ar/bmi-calculator', '/ar/tools', '/ar/why']) {
    const entry = entries.find((item) => new URL(item.url).pathname === path);
    assert.ok(entry, path);
    assert.equal(new URL(entry.url).hostname, 'nutreeai.com');
  }
  const tdee = entries.find((item) => new URL(item.url).pathname === '/ar/tdee-calculator');
  assert.equal(tdee?.alternates?.languages?.ar, 'https://nutreeai.com/ar/tdee-calculator');
  const home = entries.find((item) => new URL(item.url).pathname === '/ar');
  assert.equal(home?.alternates?.languages?.ar, 'https://nutreeai.com/ar');
});

test('hreflang maps include Arabic on home, calculator and page-family URLs', () => {
  assert.equal(HOME_LANGUAGE_ALTERNATES.ar, '/ar');
  assert.equal(calculatorAlternates('tdee').ar, calculatorPath('tdee', 'ar'));
  assert.equal(calculatorAlternates('bmi').ar, calculatorPath('bmi', 'ar'));
  assert.equal(pageFamilyAlternates('why').ar, '/ar/why');
  assert.equal(pageFamilyAlternates('research').ar, '/ar/research');
});

test('calculator trust line, embed link and footer legal labels are localized for ar/ja/ko/ru', () => {
  const english = editorialDisclosureCopy('en');
  for (const language of ['ar', 'ja', 'ko', 'ru'] as const) {
    const copy = editorialDisclosureCopy(language);
    assert.notEqual(copy.before, english.before, language);
    assert.notEqual(copy.byline, english.byline, language);
    assert.equal(copy.before.includes('Formulas and copy'), false, language);
    assert.equal(`${copy.before}${copy.byline}${copy.mid}`.includes('The Nutree team'), false, language);
  }
  assert.equal(editorialDisclosureCopy('ar').byline, 'فريق Nutree');
  assert.equal(editorialDisclosureCopy('ja').byline, 'Nutreeチーム');
  assert.equal(editorialDisclosureCopy('ko').byline, 'Nutree 팀');
  assert.equal(editorialDisclosureCopy('ru').byline, 'команда Nutree');

  assert.notEqual(EMBED_LANDING_LINK_LABEL.ar, 'See the embed page');
  assert.notEqual(EMBED_LANDING_LINK_LABEL.ja, 'See the embed page');
  assert.notEqual(EMBED_LANDING_LINK_LABEL.ko, 'See the embed page');
  assert.notEqual(EMBED_LANDING_LINK_LABEL.ru, 'See the embed page');

  for (const language of ['ar', 'ja', 'ko', 'ru'] as const) {
    const footer = intlTranslations[language].footer;
    assert.notEqual(footer.taxId, translations.en.footer.taxId, language);
    assert.notEqual(footer.taxIssuedDate, translations.en.footer.taxIssuedDate, language);
    assert.notEqual(footer.taxIssuedPlace, translations.en.footer.taxIssuedPlace, language);
    assert.notEqual(footer.privacyPolicy, translations.en.footer.privacyPolicy, language);
    assert.notEqual(footer.termsOfService, translations.en.footer.termsOfService, language);
    assert.notEqual(footer.deleteAccount, translations.en.footer.deleteAccount, language);
  }
});

test('/ar/why title and H1 use Arabic wording for skinny fat', () => {
  const why = INTL_PAGES.ar.why;
  assert.equal(why.title.includes('skinny fat'), false);
  assert.equal(why.copy.heroTitle.includes('skinny fat'), false);
  assert.ok(why.title.includes('السمنة النحيفة'));
  assert.ok(why.copy.heroTitle.includes('السمنة النحيفة'));
});
