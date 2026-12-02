import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BMI_COPY, bmiSources } from '../src/lib/bmi-content';
import { CALCULATOR_LABELS } from '../src/lib/calculator-labels';
import { CALCULATOR_LANGUAGES, CALCULATOR_TOOLS } from '../src/lib/calculator-tools';
import { PROTEIN_COPY, PROTEIN_SOURCES } from '../src/lib/protein-content';

// site-context.md section 7: no price, no "free", no competitor names.
const BANNED = /free|miễn phí|gratis|gratuit|kostenlos|無料|免费|免費|myfitnesspal|macrofactor|dietfit|\$|€|₫|\bUSD\b|\bVND\b/i;

function allText(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allText);
  if (value && typeof value === 'object') return Object.values(value).flatMap(allText);
  return [];
}

test('both tools have a page copy for every language, with a unique title ending in the brand', () => {
  for (const copies of [BMI_COPY, PROTEIN_COPY]) {
    const titles = new Set<string>();
    for (const language of CALCULATOR_LANGUAGES) {
      const copy = copies[language];
      assert.ok(copy.metaTitle.endsWith(' | Nutree'), `${language} title`);
      assert.ok(copy.metaDescription.length > 40 && copy.metaDescription.length < 260, `${language} description length`);
      assert.ok(copy.h1.length > 0 && copy.intro.length > 0);
      assert.ok(copy.faq.length >= 4, `${language} FAQ`);
      titles.add(copy.metaTitle);
    }
    assert.equal(titles.size, CALCULATOR_LANGUAGES.length);
  }
});

test('titles (with the brand suffix) are at most 60 characters and descriptions at most 160', () => {
  for (const [tool, copies] of [['bmi', BMI_COPY], ['protein', PROTEIN_COPY]] as const) {
    for (const language of CALCULATOR_LANGUAGES) {
      const { metaTitle, metaDescription } = copies[language];
      assert.ok([...metaTitle].length <= 60, `${tool} ${language} title is ${[...metaTitle].length}`);
      assert.ok([...metaDescription].length <= 160, `${tool} ${language} description is ${[...metaDescription].length}`);
    }
  }
});

test('titles start with the keyword used as the link label', () => {
  // Vietnamese and English titles begin with the exact label; other languages use a longer form of it.
  for (const language of ['vi', 'en'] as const) {
    assert.ok(BMI_COPY[language].metaTitle.toLowerCase().startsWith(CALCULATOR_LABELS.bmi[language].toLowerCase()));
    assert.ok(PROTEIN_COPY[language].metaTitle.toLowerCase().startsWith(CALCULATOR_LABELS.protein[language].toLowerCase()));
  }
});

test('no tool shares a link label with another in the same language', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    const labels = CALCULATOR_TOOLS.map((tool) => CALCULATOR_LABELS[tool][language]);
    assert.equal(new Set(labels).size, labels.length, language);
  }
});

test('no price, "free" or competitor name appears in any copy', () => {
  for (const text of [...allText(BMI_COPY), ...allText(PROTEIN_COPY)]) {
    // Functions (result templates) are skipped by allText; check their output separately below.
    assert.ok(!BANNED.test(text), text);
  }
  for (const copy of Object.values(PROTEIN_COPY)) {
    assert.ok(!BANNED.test(copy.result.grams('1', '2') + copy.result.perMealValue('3')));
  }
});

test('every source link is https and the Japanese and Chinese pages cite their national standard', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    for (const source of [...bmiSources(language), ...PROTEIN_SOURCES]) assert.ok(source.href.startsWith('https://'));
  }
  assert.ok(bmiSources('ja').some((source) => source.href.includes('mhlw.go.jp')));
  assert.ok(bmiSources('zh').some((source) => source.href.includes('gov.cn')));
  assert.equal(bmiSources('en').length, 2);
});
