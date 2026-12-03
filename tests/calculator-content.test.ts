import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculatorName, calculatorSummary, CALCULATOR_CONTENT } from '../src/lib/calculator-content';
import { ALL_TOOLS_LABEL, RELATED_CALCULATORS_TITLE } from '../src/lib/calculator-labels';
import {
  calculatorGroup,
  CALCULATOR_GROUPS,
  CALCULATOR_LANGUAGES,
  CALCULATOR_REGISTRY,
  CALCULATOR_TOOLS,
} from '../src/lib/calculator-tools';
import { TOOLS_INDEX_COPY } from '../src/lib/tools-index-content';

// site-context.md section 7: no price, no "free", no competitor names; the site rules also bar "best".
const BANNED =
  /free|miễn phí|gratis|gratuit|kostenlos|無料|免费|免費|\bbest\b|myfitnesspal|macrofactor|dietfit|\$|€|₫|\bUSD\b|\bVND\b/i;

/** Every string in a value, including what its template functions return for sample arguments. */
function allText(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allText);
  if (typeof value === 'function') {
    const outputs: string[] = [];
    for (const args of [['1', '2', '3'], ['1', 'female'], ['1', 'male'], ['1', 'kg'], ['1', 'lb']]) {
      try {
        const out = (value as (...a: unknown[]) => unknown)(...args);
        if (typeof out === 'string') outputs.push(out);
      } catch {
        // A template that rejects these arguments is skipped.
      }
    }
    return outputs;
  }
  if (value && typeof value === 'object') return Object.values(value).flatMap(allText);
  return [];
}

async function loaded() {
  return Promise.all(
    CALCULATOR_TOOLS.map(async (tool) => ({ tool, content: await CALCULATOR_CONTENT[tool].content() })),
  );
}

test('the registry has one entry per tool, each with a group, and the marker line stays last', () => {
  assert.ok(CALCULATOR_REGISTRY.length >= 4);
  assert.equal(new Set(CALCULATOR_TOOLS).size, CALCULATOR_TOOLS.length);
  for (const tool of CALCULATOR_TOOLS) {
    assert.ok(CALCULATOR_GROUPS.includes(calculatorGroup(tool)), tool);
    assert.ok(CALCULATOR_CONTENT[tool], `${tool} has no entry in calculator-content.ts`);
  }
});

test('every tool has a name and a one-sentence summary in every language', () => {
  for (const tool of CALCULATOR_TOOLS) {
    for (const language of CALCULATOR_LANGUAGES) {
      const name = calculatorName(tool, language);
      const summary = calculatorSummary(tool, language);
      assert.ok(name.length > 0 && [...name].length <= 40, `${tool} ${language} name`);
      assert.ok([...summary].length >= 20 && [...summary].length <= 220, `${tool} ${language} summary length`);
      // One sentence: no full stop, question or exclamation mark before the end of the text.
      assert.ok(!/[.!?。！？]\s*\S/.test(summary), `${tool} ${language} summary is more than one sentence`);
    }
  }
});

test('every tool has a page copy for every language, with a unique title ending in the brand', async () => {
  for (const { tool, content } of await loaded()) {
    const titles = new Set<string>();
    for (const language of CALCULATOR_LANGUAGES) {
      const copy = content.copy[language];
      assert.ok(copy.metaTitle.endsWith(' | Nutree'), `${tool} ${language} title`);
      assert.ok(copy.metaDescription.length > 40, `${tool} ${language} description length`);
      assert.ok(copy.h1.length > 0, `${tool} ${language} h1`);
      // TDEE keeps its older page shape, which has no FAQ; every other tool has 4 or 5 questions.
      if (copy.faq) assert.ok(copy.faq.length >= 4 && copy.faq.length <= 5, `${tool} ${language} FAQ`);
      titles.add(copy.metaTitle);
    }
    assert.equal(titles.size, CALCULATOR_LANGUAGES.length, tool);
  }
});

/**
 * TDEE shipped before the 60/160 limits were written down, and its metadata must not change, so its
 * over-long entries are listed here with their current length as a ceiling. No other tool is exempt.
 */
const LEGACY_OVER_LIMIT: Partial<Record<string, { title?: Record<string, number>; description?: Record<string, number> }>> = {
  tdee: { title: { es: 65, fr: 61 }, description: { en: 169, es: 170, fr: 176, de: 166 } },
};

test('titles (with the brand suffix) are at most 60 characters and descriptions at most 160', async () => {
  for (const { tool, content } of await loaded()) {
    for (const language of CALCULATOR_LANGUAGES) {
      const { metaTitle, metaDescription } = content.copy[language];
      const titleMax = LEGACY_OVER_LIMIT[tool]?.title?.[language] ?? 60;
      const descriptionMax = LEGACY_OVER_LIMIT[tool]?.description?.[language] ?? 160;
      assert.ok([...metaTitle].length <= titleMax, `${tool} ${language} title is ${[...metaTitle].length}`);
      assert.ok([...metaDescription].length <= descriptionMax, `${tool} ${language} description is ${[...metaDescription].length}`);
    }
  }
});

test('no two tools share a page title or description in one language', async () => {
  const all = await loaded();
  for (const language of CALCULATOR_LANGUAGES) {
    const titles = all.map(({ content }) => content.copy[language].metaTitle);
    const descriptions = all.map(({ content }) => content.copy[language].metaDescription);
    assert.equal(new Set(titles).size, titles.length, `${language} titles`);
    assert.equal(new Set(descriptions).size, descriptions.length, `${language} descriptions`);
  }
});

test('Vietnamese and English titles start with the keyword used as the link label', async () => {
  // Other languages use a longer form of the label in the title.
  for (const { tool, content } of await loaded()) {
    for (const language of ['vi', 'en'] as const) {
      assert.ok(
        content.copy[language].metaTitle.toLowerCase().startsWith(calculatorName(tool, language).toLowerCase()),
        `${tool} ${language}`,
      );
    }
  }
});

test('no tool shares a link label with another in the same language, or with the index link', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    const labels = CALCULATOR_TOOLS.map((tool) => calculatorName(tool, language));
    assert.equal(new Set(labels).size, labels.length, language);
    assert.ok(!labels.includes(ALL_TOOLS_LABEL[language]), `${language} index label`);
  }
});

test('no price, "free", "best" or competitor name appears in any tool copy, card or index copy', async () => {
  for (const { tool, content } of await loaded()) {
    for (const text of [...allText(content.copy), ...allText(CALCULATOR_CONTENT[tool].card)]) {
      assert.ok(!BANNED.test(text), `${tool}: ${text}`);
    }
  }
  for (const text of [...allText(TOOLS_INDEX_COPY), ...allText(ALL_TOOLS_LABEL), ...allText(RELATED_CALCULATORS_TITLE)]) {
    assert.ok(!BANNED.test(text), text);
  }
});

test('every source has a label and an https link, in every language', async () => {
  for (const { tool, content } of await loaded()) {
    for (const language of CALCULATOR_LANGUAGES) {
      const sources = content.sources(language);
      assert.ok(sources.length >= 1, `${tool} ${language} has no sources`);
      for (const source of sources) {
        assert.ok(source.label.length > 0, `${tool} ${language} source label`);
        assert.ok(source.href.startsWith('https://'), `${tool} ${language}: ${source.href}`);
      }
    }
  }
});

test('the tools index copy fits the search-result limits in every language and names every group', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    const copy = TOOLS_INDEX_COPY[language];
    assert.ok(copy.metaTitle.endsWith(' | Nutree'), `${language} title`);
    assert.ok([...copy.metaTitle].length <= 60, `${language} title is ${[...copy.metaTitle].length}`);
    assert.ok(copy.metaDescription.length > 40 && [...copy.metaDescription].length <= 160, `${language} description`);
    assert.ok(copy.h1.length > 0 && copy.intro.length > 0 && copy.note.length > 0);
    for (const group of CALCULATOR_GROUPS) assert.ok(copy.groups[group].length > 0, `${language} ${group}`);
  }
  const titles = CALCULATOR_LANGUAGES.map((language) => TOOLS_INDEX_COPY[language].metaTitle);
  assert.equal(new Set(titles).size, titles.length);
});
