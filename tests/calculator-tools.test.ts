import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  calculatorAlternates,
  toolsIndexAlternates,
  toolsIndexFromPath,
  toolsIndexPath,
  TOOLS_INDEX_PATHS,
  calculatorFromPath,
  calculatorPath,
  CALCULATOR_LANGUAGES,
  CALCULATOR_TOOLS,
} from '../src/lib/calculator-tools';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
import { isNoindexLocale, NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { getRouteLocale, languageSwitchHref } from '../src/lib/route-locale';

test('each tool has the documented URL in every language', () => {
  assert.equal(calculatorPath('bmi', 'vi'), '/tinh-bmi');
  assert.equal(calculatorPath('bmi', 'en'), '/en/bmi-calculator');
  assert.equal(calculatorPath('bmi', 'ja'), '/ja/bmi-calculator');
  assert.equal(calculatorPath('protein', 'vi'), '/tinh-protein');
  assert.equal(calculatorPath('protein', 'en'), '/en/protein-calculator');
  assert.equal(calculatorPath('protein', 'de'), '/de/protein-calculator');
  assert.equal(calculatorPath('tdee', 'vi'), '/tinh-tdee');
  assert.equal(calculatorPath('tdee', 'zh'), '/zh/tdee-calculator');
  assert.equal(calculatorPath('calorie-deficit', 'vi'), '/tinh-tham-hut-calo');
  assert.equal(calculatorPath('calorie-deficit', 'en'), '/en/calorie-deficit-calculator');
  assert.equal(calculatorPath('calorie-deficit', 'ja'), '/ja/calorie-deficit-calculator');
});

test('hreflang lists indexed languages and x-default on English', () => {
  const indexed = CALCULATOR_LANGUAGES.filter((language) => !isNoindexLocale(language));
  for (const tool of CALCULATOR_TOOLS) {
    const alternates = calculatorAlternates(tool);
    assert.equal(Object.keys(alternates).length, indexed.length + 1);
    assert.equal(alternates['x-default'], alternates.en);
    for (const language of indexed) assert.equal(alternates[language], calculatorPath(tool, language));
    for (const language of NOINDEX_LOCALES) assert.equal(alternates[language], undefined, language);
  }
});

test('a path maps back to its tool and language, with or without a trailing slash', () => {
  for (const tool of CALCULATOR_TOOLS) {
    for (const language of CALCULATOR_LANGUAGES) {
      assert.deepEqual(calculatorFromPath(calculatorPath(tool, language)), { tool, language });
      assert.deepEqual(calculatorFromPath(`${calculatorPath(tool, language)}/`), { tool, language });
    }
  }
  assert.equal(calculatorFromPath('/en/blog'), undefined);
  assert.equal(calculatorFromPath('/'), undefined);
  assert.equal(calculatorFromPath(null), undefined);
});

test('the language picker keeps the visitor on the same tool', () => {
  for (const tool of CALCULATOR_TOOLS) {
    for (const from of CALCULATOR_LANGUAGES) {
      assert.equal(languageSwitchHref(calculatorPath(tool, from), 'vi'), calculatorPath(tool, 'vi'));
      assert.equal(languageSwitchHref(calculatorPath(tool, from), 'en'), calculatorPath(tool, 'en'));
    }
  }
});

test('the pages in the five other languages are recognised, and Vietnamese and English have a fixed locale', () => {
  for (const tool of CALCULATOR_TOOLS) {
    assert.equal(intlLanguageFromPath(calculatorPath(tool, 'fr')), 'fr');
    assert.equal(getRouteLocale(calculatorPath(tool, 'vi')), 'vi');
    assert.equal(getRouteLocale(calculatorPath(tool, 'en')), 'en');
    assert.equal(getRouteLocale(calculatorPath(tool, 'es')), undefined);
  }
});

test('no two tools or index pages share a URL', () => {
  const paths = [
    ...CALCULATOR_TOOLS.flatMap((tool) => CALCULATOR_LANGUAGES.map((language) => calculatorPath(tool, language))),
    ...CALCULATOR_LANGUAGES.map((language) => toolsIndexPath(language)),
  ];
  assert.equal(new Set(paths).size, paths.length);
});

test('the tools index has the documented URL in every language', () => {
  assert.equal(toolsIndexPath('vi'), '/cong-cu');
  assert.equal(toolsIndexPath('en'), '/en/tools');
  for (const language of ['es', 'fr', 'de', 'ja', 'zh'] as const) assert.equal(toolsIndexPath(language), `/${language}/tools`);
});

test('the tools index hreflang lists indexed languages and x-default on English', () => {
  const indexed = CALCULATOR_LANGUAGES.filter((language) => !isNoindexLocale(language));
  const alternates = toolsIndexAlternates();
  assert.equal(Object.keys(alternates).length, indexed.length + 1);
  assert.equal(alternates['x-default'], '/en/tools');
  for (const language of indexed) assert.equal(alternates[language], TOOLS_INDEX_PATHS[language]);
  for (const language of NOINDEX_LOCALES) assert.equal(alternates[language], undefined, language);
});

test('an index path maps back to its language and is not a tool', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    assert.equal(toolsIndexFromPath(toolsIndexPath(language)), language);
    assert.equal(toolsIndexFromPath(`${toolsIndexPath(language)}/`), language);
    assert.equal(calculatorFromPath(toolsIndexPath(language)), undefined);
  }
  assert.equal(toolsIndexFromPath('/en/blog'), undefined);
  assert.equal(toolsIndexFromPath(null), undefined);
});

test('the language picker moves between the seven index pages, and the five languages own theirs', () => {
  for (const from of CALCULATOR_LANGUAGES) {
    assert.equal(languageSwitchHref(toolsIndexPath(from), 'vi'), '/cong-cu');
    assert.equal(languageSwitchHref(toolsIndexPath(from), 'en'), '/en/tools');
  }
  for (const language of ['es', 'fr', 'de', 'ja', 'zh'] as const) {
    assert.equal(intlLanguageFromPath(toolsIndexPath(language)), language);
    assert.equal(getRouteLocale(toolsIndexPath(language)), undefined);
  }
  assert.equal(getRouteLocale('/cong-cu'), 'vi');
  assert.equal(getRouteLocale('/en/tools'), 'en');
});
