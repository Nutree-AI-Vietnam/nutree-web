import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculatorName } from '../src/lib/calculator-content';
import { CALCULATOR_PATHS, toolsIndexPath } from '../src/lib/calculator-tools';
import { CALORIE_SCANNER_HUB, CALORIE_SCANNER_PATH } from '../src/lib/calorie-scanner-content';
import { HOME_TOOLS_HEADING, homeToolLinks, homeToolsHub, isHomeToolsLanguage } from '../src/lib/home-tools';
import { MEAL_PLAN_PATH } from '../src/lib/meal-plan';
import { relatedEnergyScannerLink } from '../src/components/tools/RelatedCalculators';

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
    { href: CALCULATOR_PATHS.bmi.vi, label: calculatorName('bmi', 'vi') },
    { href: CALCULATOR_PATHS.sleep.vi, label: calculatorName('sleep', 'vi') },
    { href: CALCULATOR_PATHS['ideal-weight'].vi, label: calculatorName('ideal-weight', 'vi') },
    { href: CALCULATOR_PATHS.macro.vi, label: calculatorName('macro', 'vi') },
  ]);
  assert.equal(calculatorName('tdee', 'vi'), 'Tính TDEE');
  assert.equal(HOME_TOOLS_HEADING.vi, 'Công cụ miễn phí');
  assert.equal(homeToolsHub('vi').href, toolsIndexPath('vi'));

  assert.deepEqual(
    homeToolLinks('en').map((link) => link.href),
    [
      CALCULATOR_PATHS.tdee.en,
      CALCULATOR_PATHS.macro.en,
      CALCULATOR_PATHS.protein.en,
      CALORIE_SCANNER_PATH.en,
      CALCULATOR_PATHS.bmi.en,
      CALCULATOR_PATHS.sleep.en,
      CALCULATOR_PATHS['ideal-weight'].en,
      CALCULATOR_PATHS['calorie-deficit'].en,
    ],
  );
  assert.deepEqual(
    homeToolLinks('en').map((link) => link.label),
    [
      'TDEE calculator',
      'macro calculator',
      'protein calculator',
      'AI Calorie Scanner',
      'BMI calculator',
      'Sleep calculator',
      'ideal weight calculator',
      'Calorie deficit calculator',
    ],
  );
  assert.equal(HOME_TOOLS_HEADING.en, 'Free tools');
  assert.equal(homeToolsHub('en').href, '/en/tools');

  assert.deepEqual(
    homeToolLinks('es').map((link) => link.href),
    [
      CALCULATOR_PATHS.tdee.es,
      CALCULATOR_PATHS.protein.es,
      CALCULATOR_PATHS.macro.es,
      CALORIE_SCANNER_PATH.es,
      CALCULATOR_PATHS.bmi.es,
      CALCULATOR_PATHS.sleep.es,
      CALCULATOR_PATHS['ideal-weight'].es,
      CALCULATOR_PATHS['calorie-deficit'].es,
    ],
  );
  assert.deepEqual(
    homeToolLinks('es').map((link) => link.label),
    [
      'calculadora de TDEE',
      'calculadora de proteínas',
      'calculadora de macros',
      'escáner de calorías con IA',
      'Calculadora de IMC',
      'Calculadora de sueño',
      'calculadora de peso ideal',
      'Calculadora de déficit calórico',
    ],
  );
  assert.equal(HOME_TOOLS_HEADING.es, 'Herramientas gratuitas');
  assert.equal(homeToolsHub('es').href, '/es/tools');
  assert.equal(homeToolLinks('vi').length, 8);
  assert.equal(homeToolLinks('en').length, 8);
  assert.equal(homeToolLinks('es').length, 8);
});

test('English and Spanish energy tools link the calorie scanner', () => {
  for (const tool of ['tdee', 'macro', 'protein', 'calorie-deficit'] as const) {
    assert.deepEqual(relatedEnergyScannerLink(tool, 'en'), {
      href: CALORIE_SCANNER_PATH.en,
      label: CALORIE_SCANNER_HUB.en.name,
    });
    assert.deepEqual(relatedEnergyScannerLink(tool, 'es'), {
      href: CALORIE_SCANNER_PATH.es,
      label: CALORIE_SCANNER_HUB.es.name,
    });
    assert.equal(relatedEnergyScannerLink(tool, 'vi'), undefined);
    assert.equal(relatedEnergyScannerLink(tool, 'fr'), undefined);
  }
  assert.equal(relatedEnergyScannerLink('bmi', 'en'), undefined);
  assert.equal(relatedEnergyScannerLink('sleep', 'es'), undefined);
  assert.equal(CALORIE_SCANNER_HUB.en.name, 'AI Calorie Scanner');
  assert.equal(CALORIE_SCANNER_HUB.es.name, 'Escáner de calorías con IA');
});
