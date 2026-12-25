import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { PROTEIN_EN } from '../src/lib/calculators/protein/en';
import { calculateProtein, poundsToKg, PROTEIN_PER_KG } from '../src/lib/protein';
import { gramsPerPound, proteinReferenceRows } from '../src/lib/protein-reference';

test('general adults get the WHO/FAO/UNU safe level of 0.83 g/kg', () => {
  const result = calculateProtein({ weightKg: 60, profile: 'general' });
  assert.ok(result);
  assert.equal(result.perKgLow, 0.83);
  assert.equal(result.gramsLow, 50); // 49.8
  assert.equal(result.gramsHigh, 50);
  assert.equal(result.perMeal, null);
});

test('adults over 65 get 1.0 to 1.2 g/kg (PROT-AGE)', () => {
  const result = calculateProtein({ weightKg: 70, profile: 'older' });
  assert.equal(result?.gramsLow, 70);
  assert.equal(result?.gramsHigh, 84);
  assert.equal(result?.perMeal, null);
});

test('people who exercise get 1.4 to 2.0 g/kg and a 0.25 g/kg meal dose (ISSN)', () => {
  const result = calculateProtein({ weightKg: 70, profile: 'active' });
  assert.equal(result?.gramsLow, 98);
  assert.equal(result?.gramsHigh, 140);
  assert.equal(result?.perMeal, 18); // 17.5 rounds to 18
});

test('no result outside 35 to 250 kg, or for a missing weight', () => {
  assert.equal(calculateProtein({ weightKg: 34, profile: 'active' }), null);
  assert.equal(calculateProtein({ weightKg: 251, profile: 'active' }), null);
  assert.equal(calculateProtein({ weightKg: Number.NaN, profile: 'general' }), null);
  assert.equal(calculateProtein({ weightKg: 0, profile: 'general' }), null);
});

test('pounds convert to kilograms', () => {
  assert.ok(Math.abs(poundsToKg(150) - 68.0388555) < 1e-6);
  assert.equal(calculateProtein({ weightKg: poundsToKg(154), profile: 'active' })?.gramsLow, 98);
});

test('the English reference table uses the calculator’s rounded grams and g/lb figures', () => {
  const rows = proteinReferenceRows();
  assert.deepEqual(
    rows.map((row) => row.weightKg),
    [50, 60, 70, 80, 90, 100],
  );
  assert.deepEqual(rows[0], { weightKg: 50, general: '42 g', older: '50–60 g', active: '70–100 g' });
  assert.deepEqual(rows[2], { weightKg: 70, general: '58 g', older: '70–84 g', active: '98–140 g' });
  assert.deepEqual(rows[5], { weightKg: 100, general: '83 g', older: '100–120 g', active: '140–200 g' });
  for (const row of rows) {
    for (const profile of ['general', 'older', 'active'] as const) {
      const result = calculateProtein({ weightKg: row.weightKg, profile });
      assert.ok(result, `${row.weightKg} ${profile}`);
      const label = result.gramsLow === result.gramsHigh ? `${result.gramsLow} g` : `${result.gramsLow}–${result.gramsHigh} g`;
      assert.equal(row[profile], label);
    }
  }
  assert.equal(gramsPerPound(PROTEIN_PER_KG.general.low), 0.38);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.older.low), 0.45);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.older.high), 0.54);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.active.low), 0.64);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.active.high), 0.91);
});

test('the English protein page links the weight-loss protein guide once and keeps its FAQ', () => {
  assert.match(
    PROTEIN_EN.how.paragraphs.join('\n'),
    /\[how much protein per day to lose weight\]\(\/en\/blog\/how-much-protein-per-day-to-lose-weight\)/,
  );
  assert.equal(
    (PROTEIN_EN.how.paragraphs.join('\n').match(/\/en\/blog\/how-much-protein-per-day-to-lose-weight/g) ?? []).length,
    1,
  );
  assert.equal(PROTEIN_EN.faq.length, 5);
  assert.equal(PROTEIN_EN.metaTitle, 'Protein calculator: daily protein by body weight | Nutree');
  assert.equal(PROTEIN_EN.h1, 'Protein calculator');
  const page = readFileSync(new URL('../src/components/tools/ProteinCalculatorPage.tsx', import.meta.url), 'utf8');
  assert.match(page, /ProteinReferenceTable/);
  assert.match(page, /language === 'en'/);
});
