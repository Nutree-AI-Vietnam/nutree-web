import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MacroCalculatorPage } from '../src/components/tools/MacroCalculatorPage';
import { RuMacroGuide } from '../src/components/tools/RuMacroGuide';
import { CALCULATOR_LANGUAGES } from '../src/lib/calculator-tools';
import { MACRO_RU } from '../src/lib/calculators/macro/ru';
import { MACRO_COPY } from '../src/lib/macro-content';
import { AMDR, calculateMacros, FAT_SHARE, KCAL_PER_GRAM, proteinPerKgFor, type MacroGoal } from '../src/lib/macro';
import {
  RU_MACRO_CALORIES,
  RU_MACRO_GOALS,
  RU_MACRO_GUIDE,
  RU_MACRO_WEIGHT_KG,
  ruMacroSplitRows,
} from '../src/lib/macro-ru-guide';
import { PROTEIN_PER_KG } from '../src/lib/protein';
import { hrefsFromHtml } from './quiz-link';

/** Dot for thousands and comma for decimals, as in the Spanish calculator prose. */
function esProse(value: number, digits = 0): string {
  const [ints, frac = ''] = value.toFixed(digits).split('.');
  const grouped = ints.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return digits > 0 ? `${grouped},${frac}` : grouped;
}

test('energy per gram is 4, 4 and 9 kcal (Atwater general factors)', () => {
  assert.deepEqual(KCAL_PER_GRAM, { protein: 4, carbs: 4, fat: 9 });
});

test('the adult ranges are 10–35% protein, 45–65% carbohydrate, 20–35% fat', () => {
  assert.deepEqual(AMDR.protein, { low: 10, high: 35 });
  assert.deepEqual(AMDR.carbs, { low: 45, high: 65 });
  assert.deepEqual(AMDR.fat, { low: 20, high: 35 });
  assert.ok(FAT_SHARE * 100 >= AMDR.fat.low && FAT_SHARE * 100 <= AMDR.fat.high);
});

test('protein per kg comes from the ranges in protein.ts, with no new number', () => {
  assert.equal(proteinPerKgFor('maintain'), PROTEIN_PER_KG.general.low); // 0.83
  assert.equal(proteinPerKgFor('lose'), PROTEIN_PER_KG.active.high); // 2.0
  assert.equal(proteinPerKgFor('build'), (PROTEIN_PER_KG.active.low + PROTEIN_PER_KG.active.high) / 2); // 1.7
  assert.equal(proteinPerKgFor('maintain'), 0.83);
  assert.ok(Math.abs(proteinPerKgFor('build') - 1.7) < 1e-9);
});

test('known value: 2,000 kcal, 70 kg, maintain', () => {
  // Protein 0.83 × 70 = 58.1 g = 232 kcal = 11.6% → 12%. Fat 25% = 500 kcal = 55.6 g.
  // Carbohydrate 2,000 − 232.4 − 500 = 1,267.6 kcal = 316.9 g = 63%.
  const result = calculateMacros({ calories: 2000, weightKg: 70, goal: 'maintain' });
  assert.ok(result);
  assert.equal(result.perKg, 0.83);
  assert.deepEqual(result.protein, { grams: 58, kcal: 232, percent: 12, status: 'within' });
  assert.deepEqual(result.fat, { grams: 56, kcal: 500, percent: 25, status: 'within' });
  assert.deepEqual(result.carbs, { grams: 317, kcal: 1268, percent: 63, status: 'within' });
  assert.equal(result.anyOutside, false);
  assert.equal(result.proteinUsesAllCalories, false);
});

test('known value: 2,500 kcal, 80 kg, build muscle', () => {
  // Protein 1.7 × 80 = 136 g = 544 kcal = 21.8% → 22%. Fat 625 kcal = 69.4 g. Carbohydrate 1,331 kcal = 332.75 g = 53%.
  const result = calculateMacros({ calories: 2500, weightKg: 80, goal: 'build' });
  assert.ok(result);
  assert.deepEqual(result.protein, { grams: 136, kcal: 544, percent: 22, status: 'within' });
  assert.deepEqual(result.fat, { grams: 69, kcal: 625, percent: 25, status: 'within' });
  assert.deepEqual(result.carbs, { grams: 333, kcal: 1331, percent: 53, status: 'within' });
  assert.equal(result.anyOutside, false);
});

test('a preset that pushes protein above and carbohydrate below the range says so', () => {
  // Lose fat: 2.0 × 90 = 180 g = 720 kcal of 1,500 = 48% (above 35%). Fat 375 kcal = 25%.
  // Carbohydrate 405 kcal = 101 g = 27% (below 45%).
  const result = calculateMacros({ calories: 1500, weightKg: 90, goal: 'lose' });
  assert.ok(result);
  assert.deepEqual(result.protein, { grams: 180, kcal: 720, percent: 48, status: 'above' });
  assert.deepEqual(result.fat, { grams: 42, kcal: 375, percent: 25, status: 'within' });
  assert.deepEqual(result.carbs, { grams: 101, kcal: 405, percent: 27, status: 'below' });
  assert.equal(result.anyOutside, true);
});

test('protein below 10% of energy is flagged as below', () => {
  // 35 kg × 0.83 = 29 g = 116 kcal of 3,000 = 3.9% → 4%. Carbohydrate takes the rest: 71%, above 65%.
  const result = calculateMacros({ calories: 3000, weightKg: 35, goal: 'maintain' });
  assert.ok(result);
  assert.equal(result.protein.percent, 4);
  assert.equal(result.protein.status, 'below');
  assert.equal(result.carbs.percent, 71);
  assert.equal(result.carbs.status, 'above');
  assert.equal(result.anyOutside, true);
});

test('the three percentages always add up to 100 and the energy adds up to the calories', () => {
  const goals: MacroGoal[] = ['maintain', 'lose', 'build'];
  for (const goal of goals) {
    for (const calories of [1000, 1234, 1800, 2150, 3333, 6000]) {
      for (const weightKg of [35, 52.5, 68, 91.3, 140, 250]) {
        const result = calculateMacros({ calories, weightKg, goal });
        assert.ok(result, `${goal} ${calories} ${weightKg}`);
        assert.equal(result.protein.percent + result.carbs.percent + result.fat.percent, 100);
        // Each share is rounded to the kcal, so the sum may differ from the calories by 1–2 kcal.
        const sum = result.protein.kcal + result.carbs.kcal + result.fat.kcal;
        assert.ok(Math.abs(sum - calories) <= 2, `${goal} ${calories} ${weightKg}: ${sum}`);
      }
    }
  }
});

test('when protein for the body weight needs all the calories, fat and carbohydrate get nothing and it is flagged', () => {
  // 250 kg × 2.0 × 4 = 2,000 kcal, more than the 1,000 available.
  const result = calculateMacros({ calories: 1000, weightKg: 250, goal: 'lose' });
  assert.ok(result);
  assert.equal(result.proteinUsesAllCalories, true);
  assert.deepEqual(result.protein, { grams: 250, kcal: 1000, percent: 100, status: 'above' });
  assert.equal(result.fat.grams, 0);
  assert.equal(result.carbs.grams, 0);
  assert.equal(result.fat.status, 'below');
  assert.equal(result.carbs.status, 'below');
});

test('the edges of the input ranges are accepted', () => {
  assert.ok(calculateMacros({ calories: 1000, weightKg: 35, goal: 'maintain' }));
  assert.ok(calculateMacros({ calories: 6000, weightKg: 250, goal: 'build' }));
});

test('the Spanish macro page explains the default example with the calculator’s own numbers', () => {
  const calories = 2000;
  const weightKg = 70;
  const result = calculateMacros({ calories, weightKg, goal: 'maintain' });
  assert.ok(result);
  const copy = MACRO_COPY.es;
  assert.equal(copy.metaTitle, 'Calculadora de macros: proteínas, hidratos y grasas | Nutree');
  assert.equal(copy.h1, 'Calculadora de macros');
  assert.equal(
    copy.metaDescription,
    'Calculadora de macros: introduce calorías diarias, peso y objetivo para ver gramos de proteínas, carbohidratos y grasas según tu meta diaria.',
  );
  assert.equal([...copy.metaDescription].length, 141);
  assert.ok([...copy.metaDescription].length >= 140 && [...copy.metaDescription].length <= 155);
  assert.match(copy.metaDescription, /calculadora de macros/i);
  assert.match(copy.metaDescription, /proteínas, carbohidratos y grasas/);
  assert.doesNotMatch(copy.metaDescription, /\b(gratis|gratuito|free)\b/i);

  const steps = copy.how.paragraphs.find((paragraph) => paragraph.startsWith('Cómo calcular tus macros'));
  const example = copy.how.paragraphs.find((paragraph) => paragraph.startsWith('Ejemplo con los datos'));
  assert.ok(steps);
  assert.ok(example);
  for (const href of [
    '/es/tdee-calculator',
    '/es/calorie-deficit-calculator',
    '/es/protein-calculator',
    '/es/blog/que-es-el-tdee-y-como-calcularlo',
  ]) {
    assert.ok(steps.includes(`](${href})`), href);
  }
  assert.equal((steps.match(/\/es\/tdee-calculator/g) ?? []).length, 1);
  assert.equal((steps.match(/\/es\/blog\/que-es-el-tdee-y-como-calcularlo/g) ?? []).length, 1);

  const proteinGrams = weightKg * proteinPerKgFor('maintain');
  const proteinKcal = proteinGrams * KCAL_PER_GRAM.protein;
  const fatKcal = calories * FAT_SHARE;
  const carbKcal = calories - proteinKcal - fatKcal;
  assert.equal(proteinGrams.toFixed(1), '58.1');
  assert.equal(proteinKcal.toFixed(1), '232.4');
  assert.equal((fatKcal / KCAL_PER_GRAM.fat).toFixed(1), '55.6');
  assert.equal((carbKcal / KCAL_PER_GRAM.carbs).toFixed(1), '316.9');
  assert.equal(result.protein.grams, 58);
  assert.equal(result.protein.kcal, 232);
  assert.equal(result.protein.percent, 12);
  assert.equal(result.fat.grams, 56);
  assert.equal(result.fat.percent, 25);
  assert.equal(result.carbs.grams, 317);
  assert.equal(result.carbs.percent, 63);

  for (const piece of [
    esProse(calories),
    '58,1',
    `${result.protein.grams} g`,
    '232,4',
    String(result.protein.kcal),
    `${result.protein.percent} %`,
    '55,6',
    `${result.fat.grams} g`,
    '1.267,6',
    '316,9',
    `${result.carbs.grams} g`,
    `${result.carbs.percent} %`,
    '0,83',
  ]) {
    assert.ok(example.includes(piece), piece);
  }

  const questions = copy.faq.map((item) => item.question);
  assert.equal(questions.length, 10);
  for (const question of [
    '¿Cómo calcular macros?',
    '¿Cómo calcular macronutrientes?',
    '¿Qué es un contador de macros?',
    '¿Cuántas macros diarias necesito?',
  ]) {
    assert.ok(questions.includes(question), question);
  }
  assert.doesNotMatch(JSON.stringify(copy), /\b(free|gratis|gratuito)\b/i);

  for (const language of CALCULATOR_LANGUAGES) {
    if (language === 'es') continue;
    assert.equal(MACRO_COPY[language].faq.length, 5, `${language} FAQ`);
  }
  assert.equal(MACRO_COPY.en.how.paragraphs.length, 5);
  assert.equal(MACRO_COPY.es.how.paragraphs.length, MACRO_COPY.en.how.paragraphs.length + 2);
});

const RU_BANNED = /\b(free|gratis)\b|бесплатн/i;

function htmlHasQuizHost(html: string): boolean {
  return hrefsFromHtml(html).some((href) => {
    try {
      return new URL(href, 'https://nutreeai.com').hostname === 'quiz.nutreeai.com';
    } catch {
      return false;
    }
  });
}

test('Russian macro split table uses calculateMacros at 70 kg and keeps title and H1', () => {
  assert.equal(MACRO_RU.metaTitle, 'Калькулятор БЖУ: белки, жиры и углеводы в граммах | Nutree');
  assert.equal(MACRO_RU.h1, 'Калькулятор БЖУ');
  assert.ok([...MACRO_RU.metaDescription].length <= 155);
  assert.equal(MACRO_RU.metaDescription.includes('Калькулятор БЖУ'), true);
  assert.doesNotMatch(MACRO_RU.metaDescription, RU_BANNED);
  assert.equal(MACRO_RU.faq.length, 5);

  const introWords = RU_MACRO_GUIDE.intro.trim().split(/\s+/).filter(Boolean);
  assert.ok(introWords.length >= 40 && introWords.length <= 65, `ru macro intro has ${introWords.length} words`);
  assert.equal(RU_MACRO_GUIDE.intro.includes('БЖУ'), true);
  assert.equal(RU_MACRO_GUIDE.headingId, 'bju-by-calories');

  for (const goal of RU_MACRO_GOALS) {
    const rows = ruMacroSplitRows(goal);
    assert.deepEqual(
      rows.map((row) => row.calories),
      [...RU_MACRO_CALORIES],
    );
    for (const row of rows) {
      const result = calculateMacros({ calories: row.calories, weightKg: RU_MACRO_WEIGHT_KG, goal });
      assert.ok(result, `${goal} ${row.calories}`);
      assert.equal(row.proteinG, result.protein.grams);
      assert.equal(row.fatG, result.fat.grams);
      assert.equal(row.carbsG, result.carbs.grams);
    }
  }

  const maintain2000 = ruMacroSplitRows('maintain').find((row) => row.calories === 2000);
  assert.deepEqual(maintain2000, { calories: 2000, proteinG: 58, fatG: 56, carbsG: 317 });

  const html = renderToStaticMarkup(createElement(RuMacroGuide));
  assert.equal(html.includes('id="bju-by-calories"'), true);
  assert.equal(html.includes('58'), true);
  assert.equal(html.includes('317'), true);
  assert.doesNotMatch(html, RU_BANNED);

  const russian = renderToStaticMarkup(createElement(MacroCalculatorPage, { language: 'ru' }));
  assert.equal(russian.includes('<h1'), true);
  assert.equal(russian.includes(MACRO_RU.h1), true);
  assert.equal(russian.includes('id="bju-by-calories"'), true);
  assert.equal(russian.includes('Таблица БЖУ по калорийности'), true);
  assert.doesNotMatch(russian, RU_BANNED);
  assert.equal(htmlHasQuizHost(russian), false);

  for (const language of ['en', 'es', 'ja', 'ko', 'fr'] as const) {
    const other = renderToStaticMarkup(createElement(MacroCalculatorPage, { language }));
    assert.equal(other.includes('bju-by-calories'), false, language);
    assert.equal(other.includes(MACRO_COPY[language].h1), true, language);
  }
  assert.equal(MACRO_COPY.en.metaTitle, 'Macro calculator: protein, carbs and fat in grams | Nutree');
  assert.equal(MACRO_COPY.en.h1, 'Macro calculator');
  assert.equal(MACRO_COPY.es.metaTitle, 'Calculadora de macros: proteínas, hidratos y grasas | Nutree');
  assert.equal(MACRO_COPY.es.h1, 'Calculadora de macros');
});

test('invalid input gives no result', () => {
  assert.equal(calculateMacros({ calories: 999, weightKg: 70, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 6001, weightKg: 70, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: 34, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: 251, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: Number.NaN, weightKg: 70, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: Number.POSITIVE_INFINITY, goal: 'maintain' }), null);
  assert.equal(calculateMacros({ calories: 2000, weightKg: 70, goal: 'cut' as never }), null);
});
