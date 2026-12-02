import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  calculatorAlternates,
  calculatorFromPath,
  calculatorPath,
  CALCULATOR_LANGUAGES,
  CALCULATOR_TOOLS,
} from '../src/lib/calculator-tools';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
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
});

test('hreflang has seven languages and x-default on English', () => {
  for (const tool of CALCULATOR_TOOLS) {
    const alternates = calculatorAlternates(tool);
    assert.equal(Object.keys(alternates).length, 8);
    assert.equal(alternates['x-default'], alternates.en);
    for (const language of CALCULATOR_LANGUAGES) assert.equal(alternates[language], calculatorPath(tool, language));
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
