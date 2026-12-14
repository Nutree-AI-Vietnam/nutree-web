import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculatorName } from '../src/lib/calculator-content';
import { CALCULATOR_PATHS, toolsIndexPath } from '../src/lib/calculator-tools';
import { CALORIE_SCANNER_PATH } from '../src/lib/calorie-scanner-content';
import { HOME_TOOLS_HEADING, homeToolLinks, homeToolsHub, isHomeToolsLanguage } from '../src/lib/home-tools';
import { MEAL_PLAN_PATH } from '../src/lib/meal-plan';

test('the homepage tools block links the right pages in Vietnamese, English and Spanish', () => {
  assert.equal(isHomeToolsLanguage('vi'), true);
  assert.equal(isHomeToolsLanguage('en'), true);
  assert.equal(isHomeToolsLanguage('es'), true);
  assert.equal(isHomeToolsLanguage('fr'), false);

  assert.deepEqual(homeToolLinks('vi'), [
    { href: CALCULATOR_PATHS.tdee.vi, label: calculatorName('tdee', 'vi') },
    { href: CALCULATOR_PATHS.protein.vi, label: 'Tính protein theo cân nặng' },
    { href: MEAL_PLAN_PATH, label: 'Thực đơn giảm cân 1 ngày' },
    { href: CALORIE_SCANNER_PATH.vi, label: 'App scan calo bằng hình ảnh' },
  ]);
  assert.equal(calculatorName('tdee', 'vi'), 'Tính TDEE');
  assert.equal(HOME_TOOLS_HEADING.vi, 'Công cụ miễn phí');
  assert.equal(homeToolsHub('vi').href, toolsIndexPath('vi'));

  assert.deepEqual(
    homeToolLinks('en').map((link) => link.href),
    [CALCULATOR_PATHS.tdee.en, CALCULATOR_PATHS.macro.en, CALCULATOR_PATHS.protein.en, CALORIE_SCANNER_PATH.en],
  );
  assert.deepEqual(
    homeToolLinks('en').map((link) => link.label),
    ['TDEE calculator', 'macro calculator', 'protein calculator', 'AI Calorie Scanner'],
  );
  assert.equal(HOME_TOOLS_HEADING.en, 'Free tools');
  assert.equal(homeToolsHub('en').href, '/en/tools');

  assert.deepEqual(
    homeToolLinks('es').map((link) => link.href),
    [CALCULATOR_PATHS.tdee.es, CALCULATOR_PATHS.protein.es, CALCULATOR_PATHS.macro.es, CALORIE_SCANNER_PATH.es],
  );
  assert.deepEqual(
    homeToolLinks('es').map((link) => link.label),
    ['calculadora de TDEE', 'calculadora de proteínas', 'calculadora de macros', 'escáner de calorías con IA'],
  );
  assert.equal(HOME_TOOLS_HEADING.es, 'Herramientas gratuitas');
  assert.equal(homeToolsHub('es').href, '/es/tools');
});
