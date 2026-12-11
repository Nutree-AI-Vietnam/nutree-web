import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CALCULATOR_LANGUAGES } from '../src/lib/calculator-tools';
import {
  buildEmbedSnippet,
  EMBED_BUTTON_LABEL,
  EMBED_TOOLS,
  embedCanonicalUrl,
  embedIframeSrc,
  embedToolLabel,
  isEmbedTool,
  parseEmbedLang,
} from '../src/lib/embed-snippet';

test('embed tools are the three Phase-1 calculators', () => {
  assert.deepEqual([...EMBED_TOOLS], ['tdee', 'bmi', 'macro']);
  assert.equal(isEmbedTool('tdee'), true);
  assert.equal(isEmbedTool('protein'), false);
});

test('vi TDEE snippet matches the published example shape', () => {
  const snippet = buildEmbedSnippet('tdee', 'vi');
  assert.equal(
    snippet,
    [
      '<iframe src="https://nutreeai.com/embed/tdee?lang=vi&ref=embed" width="100%" height="520" loading="lazy" title="Công cụ tính TDEE"></iframe>',
      '<p>Công cụ tính TDEE bởi <a href="https://nutreeai.com/tinh-tdee">Nutree AI</a></p>',
    ].join('\n')
  );
});

test('credit link stays outside the iframe and is dofollow', () => {
  for (const tool of EMBED_TOOLS) {
    for (const language of CALCULATOR_LANGUAGES) {
      const snippet = buildEmbedSnippet(tool, language);
      const iframeClose = snippet.indexOf('</iframe>');
      const creditOpen = snippet.indexOf('<a href=');
      assert.ok(iframeClose > 0, `${tool}/${language}: missing iframe close`);
      assert.ok(creditOpen > iframeClose, `${tool}/${language}: credit link must follow the iframe`);

      const credit = snippet.slice(creditOpen, snippet.indexOf('</a>', creditOpen) + 4);
      assert.match(credit, /href="https:\/\/nutreeai\.com\//);
      assert.doesNotMatch(credit, /\brel=/i);
      assert.doesNotMatch(credit, /nofollow|sponsored|ugc/i);
      assert.match(credit, />Nutree AI</);
    }
  }
});

test('snippet and button strings exist for every locale', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    assert.ok(EMBED_BUTTON_LABEL[language].length > 0);
    for (const tool of EMBED_TOOLS) {
      assert.ok(embedToolLabel(tool, language).length > 0);
      const snippet = buildEmbedSnippet(tool, language);
      assert.match(snippet, new RegExp(`lang=${language}`));
      assert.match(snippet, /ref=embed/);
      assert.equal(embedIframeSrc(tool, language), `https://nutreeai.com/embed/${tool}?lang=${language}&ref=embed`);
      assert.match(embedCanonicalUrl(tool, language), /^https:\/\/nutreeai\.com\//);
    }
  }
});

test('parseEmbedLang falls back to Vietnamese', () => {
  assert.equal(parseEmbedLang('en'), 'en');
  assert.equal(parseEmbedLang('zh-tw'), 'zh-tw');
  assert.equal(parseEmbedLang('nope'), 'vi');
  assert.equal(parseEmbedLang(undefined), 'vi');
});

test('English and non-vi locales use prefixed calculator URLs in the credit link', () => {
  assert.match(buildEmbedSnippet('bmi', 'en'), /href="https:\/\/nutreeai\.com\/en\/bmi-calculator"/);
  assert.match(buildEmbedSnippet('macro', 'ja'), /href="https:\/\/nutreeai\.com\/ja\/macro-calculator"/);
  assert.match(buildEmbedSnippet('tdee', 'vi'), /href="https:\/\/nutreeai\.com\/tinh-tdee"/);
});
