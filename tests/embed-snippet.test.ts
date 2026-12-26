import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CALCULATOR_LANGUAGES } from '../src/lib/calculator-tools';
import sitemap from '../src/app/sitemap';
import {
  buildEmbedSnippet,
  EMBED_BUTTON_LABEL,
  EMBED_CREDIT_ANCHOR,
  EMBED_CREDIT_HREF,
  EMBED_CREDIT_REL,
  EMBED_TOOLS,
  embedCanonicalUrl,
  embedIframeSrc,
  embedToolLabel,
  isEmbedTool,
  parseEmbedLang,
} from '../src/lib/embed-snippet';
import { EMBED_LANDING_PATH } from '../src/lib/embed-landing-content';

test('embed tools are the three Phase-1 calculators', () => {
  assert.deepEqual([...EMBED_TOOLS], ['tdee', 'bmi', 'macro']);
  assert.equal(isEmbedTool('tdee'), true);
  assert.equal(isEmbedTool('protein'), false);
});

const KEYWORD_ANCHOR = /tdee|bmi|macro|calo|calorie|calculator|calculadora|calculateur|rechner|계산|คำนวณ|kalkulator|калькулятор/i;

function creditFromSnippet(snippet: string): string {
  const creditOpen = snippet.indexOf('<a href=');
  return snippet.slice(creditOpen, snippet.indexOf('</a>', creditOpen) + 4);
}

test('vi TDEE snippet is one branded credit link after the iframe', () => {
  const snippet = buildEmbedSnippet('tdee', 'vi');
  assert.equal(
    snippet,
    [
      '<iframe src="https://nutreeai.com/embed/tdee?lang=vi&ref=embed" width="100%" height="520" loading="lazy" title="Công cụ tính TDEE"></iframe>',
      '<p><a href="https://nutreeai.com" rel="nofollow noopener noreferrer">Nutree</a></p>',
    ].join('\n')
  );
});

test('credit link stays outside the iframe, is brand-only, and uses nofollow', () => {
  for (const tool of EMBED_TOOLS) {
    for (const language of CALCULATOR_LANGUAGES) {
      const snippet = buildEmbedSnippet(tool, language);
      const iframeClose = snippet.indexOf('</iframe>');
      const creditOpen = snippet.indexOf('<a href=');
      assert.ok(iframeClose > 0, `${tool}/${language}: missing iframe close`);
      assert.ok(creditOpen > iframeClose, `${tool}/${language}: credit link must follow the iframe`);
      assert.equal(snippet.match(/<a\s/g)?.length, 1, `${tool}/${language}: one credit link`);

      const credit = creditFromSnippet(snippet);
      const href = credit.match(/href="([^"]+)"/)?.[1];
      assert.ok(href, `${tool}/${language}: missing href`);
      assert.equal(new URL(href, 'https://nutreeai.com').hostname, 'nutreeai.com');
      assert.equal(href, EMBED_CREDIT_HREF);
      assert.match(credit, new RegExp(`rel="${EMBED_CREDIT_REL}"`));
      assert.match(credit, new RegExp(`>${EMBED_CREDIT_ANCHOR[language]}<`));
      assert.equal(EMBED_CREDIT_ANCHOR[language], 'Nutree');
      assert.doesNotMatch(EMBED_CREDIT_ANCHOR[language], KEYWORD_ANCHOR, `${language} anchor`);
    }
  }
});

test('embed landing pages are in the sitemap and widget routes stay out', () => {
  const urls = sitemap().map((entry) => entry.url);
  const paths = urls.map((url) => new URL(url).pathname);
  assert.equal(paths.includes(EMBED_LANDING_PATH.vi), true);
  assert.equal(paths.includes(EMBED_LANDING_PATH.en), true);
  assert.equal(paths.includes(EMBED_LANDING_PATH.es), true);
  assert.equal(paths.includes('/embed/tdee'), false);
  assert.equal(paths.includes('/embed/bmi'), false);
  assert.equal(paths.includes('/embed/macro'), false);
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

test('credit href is the brand homepage in every locale', () => {
  assert.match(buildEmbedSnippet('bmi', 'en'), /href="https:\/\/nutreeai\.com"/);
  assert.match(buildEmbedSnippet('macro', 'ja'), /href="https:\/\/nutreeai\.com"/);
  assert.match(buildEmbedSnippet('tdee', 'vi'), /href="https:\/\/nutreeai\.com"/);
});
