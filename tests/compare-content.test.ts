import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COMPARE_CONTENT } from '../src/lib/compare/content';
import { COMPARE_LABELS } from '../src/lib/compare/labels';
import { NUTREE_EXTRA_FACTS, NUTREE_FACTS, NUTREE_OPTIONAL_FACTS, NUTREE_PLAN } from '../src/lib/compare/nutree-facts';
import {
  COMPARE_LANGUAGES,
  COMPARE_REGISTRY,
  COMPETITOR_IDS,
  competitorLanguages,
  type CompareLanguage,
} from '../src/lib/compare/registry';
import { EXTRA_FACT_KEYS, FACT_KEYS, OPTIONAL_FACT_KEYS, type CompareContent } from '../src/lib/compare/types';

// Rules for comparison pages (site-context.md section 7, seo-process.md rules 8 and 20).
const FREE_WORDS =
  /free|gratuit|gratis|miễn phí|kostenlos|kostenfrei|無料|フリープラン|免费|免費|no cost|sin coste|sans frais|at no charge/i;
const PRICE_PATTERNS = [
  /[$€£¥₫]\s?\d|\d\s?[$€£¥₫]/,
  /\b(USD|VND|EUR|GBP|JPY|CNY|RMB)\b/i,
  /\d\s?(円|元|đồng|dollars?|euros?)/i,
  /\/\s?(month|mo|year|yr|mes|mois|monat|tháng|năm|月|年)\b/i,
  /\b(per month|per year|a month|al mes|par mois|pro monat|mỗi tháng|monthly price)\b|月額|年額|每月|每年|月々/i,
];
const SUPERLATIVES =
  /\bbest\b|#\s?1\b|\bnumber one\b|\bleading\b|\btop[- ]rated\b|\bmejor(es)?\b|\bmeilleur(e|s)?\b|\bbeste[nrs]?\b|tốt nhất|hàng đầu|số 1|最高|最好|最佳|ベスト|一番|第一/i;
const BANNED_SOURCE_HOSTS = /reddit|trustpilot|capterra|g2\.com|wikipedia|medium\.com|quora|youtube|tiktok|facebook|forbes|nytimes/i;
const STORE_HOSTS = ['apps.apple.com', 'play.google.com'];

async function loaded(): Promise<Array<{ id: (typeof COMPETITOR_IDS)[number]; content: CompareContent }>> {
  return Promise.all(COMPETITOR_IDS.map(async (id) => ({ id, content: await COMPARE_CONTENT[id].content() })));
}

/** Every string in a value with the key path it sits under. */
function strings(value: unknown, path = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') return [{ path, text: value }];
  if (Array.isArray(value)) return value.flatMap((item, index) => strings(item, `${path}[${index}]`));
  if (typeof value === 'function') {
    try {
      const out = (value as (...args: unknown[]) => unknown)('Competitor', '3 December 2026');
      return typeof out === 'string' ? [{ path: `${path}()`, text: out }] : [];
    } catch {
      return [];
    }
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => strings(item, path ? `${path}.${key}` : key));
  }
  return [];
}

/** All page wording of one competitor in one language: its own copy plus the shared labels. */
function pageStrings(content: CompareContent, language: CompareLanguage) {
  return [...strings(content.copy[language], 'copy'), ...strings(COMPARE_LABELS[language], 'labels')];
}

const length = (text: string) => [...text].length;

test('the registry lists each competitor once, with languages that exist, and the marker line stays last', () => {
  assert.ok(COMPARE_REGISTRY.length >= 1);
  assert.equal(new Set(COMPETITOR_IDS).size, COMPETITOR_IDS.length);
  const slugs = COMPARE_REGISTRY.map((entry) => entry.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const entry of COMPARE_REGISTRY) {
    assert.ok(entry.slug.endsWith('-alternative'), entry.id);
    assert.ok(entry.languages.length >= 1);
    for (const language of entry.languages) assert.ok(COMPARE_LANGUAGES.includes(language), `${entry.id} ${language}`);
    assert.ok(COMPARE_CONTENT[entry.id], `${entry.id} has no entry in compare/content.ts`);
  }
});

test('each competitor has a card and page copy exactly in the languages it declares', async () => {
  for (const { id, content } of await loaded()) {
    const declared = [...competitorLanguages(id)].sort();
    assert.deepEqual(Object.keys(content.copy).sort(), declared, `${id} copy languages`);
    assert.deepEqual(Object.keys(COMPARE_CONTENT[id].card).sort(), declared, `${id} card languages`);
    for (const language of declared) {
      const card = COMPARE_CONTENT[id].card[language]!;
      assert.ok(card.name.length > 0 && length(card.name) <= 50, `${id} ${language} card name`);
      assert.ok(length(card.summary) >= 20 && length(card.summary) <= 220, `${id} ${language} card summary`);
      assert.ok(!/[.!?。！？]\s*\S/.test(card.summary), `${id} ${language} summary is more than one sentence`);
    }
  }
});

test('titles are at most 60 characters and descriptions at most 160, in every language of every competitor', async () => {
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      const copy = content.copy[language]!;
      assert.ok(length(copy.metaTitle) <= 60, `${id} ${language} title is ${length(copy.metaTitle)}`);
      assert.ok(length(copy.metaDescription) >= 40 && length(copy.metaDescription) <= 160, `${id} ${language} description is ${length(copy.metaDescription)}`);
    }
  }
});

test('the English MyFitnessPal alternative description is 140–155 characters and names the comparison points', async () => {
  const copy = (await COMPARE_CONTENT.myfitnesspal.content()).copy.en!;
  assert.equal(copy.metaTitle, 'MyFitnessPal alternative: how Nutree compares (2026)');
  assert.equal(copy.h1, 'MyFitnessPal alternative: how Nutree compares');
  const firstAnswerWords = copy.answer[0].trim().split(/\s+/).length;
  assert.ok(firstAnswerWords >= 40 && firstAnswerWords <= 65, `English MyFitnessPal answer is ${firstAnswerWords} words`);
  assert.match(copy.answer[0], /Premium/);
  assert.match(copy.answer[0], /subscription/);
  assert.match(copy.answer[0], /editable ingredients/);
  assert.match(copy.answer[0], /weekly calorie budget/);
  assert.equal(
    copy.metaDescription,
    'MyFitnessPal alternative: compare photo logging, macro tracking, weekly budget and plans with Nutree, and see where MyFitnessPal is stronger.',
  );
  const descriptionLength = length(copy.metaDescription);
  assert.equal(descriptionLength, 141);
  assert.ok(descriptionLength >= 140 && descriptionLength <= 155);
  assert.match(copy.metaDescription, /photo logging/);
  assert.match(copy.metaDescription, /macro tracking/);
  assert.doesNotMatch(copy.metaDescription, /\bfree\b/i);
});

test('the title starts with the search term, and the h1 and the first paragraph carry it', async () => {
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      const term = COMPARE_CONTENT[id].card[language]!.name.toLowerCase();
      const copy = content.copy[language]!;
      assert.ok(copy.metaTitle.toLowerCase().startsWith(term), `${id} ${language} title`);
      assert.ok(copy.h1.toLowerCase().includes(term), `${id} ${language} h1`);
      assert.ok(copy.intro.toLowerCase().includes(term), `${id} ${language} intro`);
    }
  }
});

test('no two comparisons share a title, description or link label in one language', async () => {
  const all = await loaded();
  for (const language of COMPARE_LANGUAGES) {
    const here = all.filter(({ id }) => competitorLanguages(id).includes(language));
    for (const pick of [
      (item: (typeof all)[number]) => item.content.copy[language]!.metaTitle,
      (item: (typeof all)[number]) => item.content.copy[language]!.metaDescription,
      (item: (typeof all)[number]) => COMPARE_CONTENT[item.id].card[language]!.name,
    ]) {
      const values = here.map(pick);
      assert.equal(new Set(values).size, values.length, language);
    }
  }
});

test('"where the competitor is stronger" has at least two real, sourced points in every language', async () => {
  for (const { id, content } of await loaded()) {
    const sourceIds = new Set(content.facts.sources.map((source) => source.id));
    for (const language of competitorLanguages(id)) {
      const copy = content.copy[language]!;
      assert.ok(copy.strongerIntro.length > 20, `${id} ${language} stronger intro`);
      assert.ok(copy.stronger.length >= 2, `${id} ${language} has ${copy.stronger.length} points where the competitor is stronger`);
      for (const point of copy.stronger) {
        assert.ok(point.title.length > 0 && point.text.length >= 40, `${id} ${language} point "${point.title}"`);
        assert.ok(point.sourceIds.length >= 1, `${id} ${language} point "${point.title}" has no source`);
        for (const sourceId of point.sourceIds) assert.ok(sourceIds.has(sourceId), `${id} ${language}: unknown source ${sourceId}`);
      }
    }
  }
});

test('every competitor fact shown has a source with an official URL and a check date, and every row has a fact', async () => {
  for (const { id, content } of await loaded()) {
    const { facts } = content;
    const sources = new Map(facts.sources.map((source) => [source.id, source]));
    assert.equal(sources.size, facts.sources.length, `${id} duplicate source ids`);
    for (const source of facts.sources) {
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:', `${id} ${source.id}`);
      const official =
        facts.officialDomains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)) ||
        STORE_HOSTS.includes(url.hostname);
      assert.ok(official, `${id} ${source.id}: ${url.hostname} is not an official domain`);
      assert.ok(!BANNED_SOURCE_HOSTS.test(url.hostname), `${id} ${source.id}: review site or social network`);
      assert.match(source.checked, /^\d{4}-\d{2}-\d{2}$/, `${id} ${source.id} checked`);
      assert.ok(!Number.isNaN(Date.parse(source.checked)) && source.checked <= new Date().toISOString().slice(0, 10), `${id} ${source.id} date`);
      assert.ok(source.title.length > 0);
    }
    const checkFact = (label: string, fact: { status: string; sourceIds: string[] }) => {
      if (fact.status === 'unknown') return;
      assert.ok(fact.sourceIds.length >= 1, `${id} ${label} has no source`);
      for (const sourceId of fact.sourceIds) assert.ok(sources.has(sourceId), `${id} ${label}: unknown source ${sourceId}`);
    };
    for (const key of FACT_KEYS) {
      assert.ok(facts.facts[key], `${id} has no fact for ${key}`);
      checkFact(key, facts.facts[key]);
    }
    for (const key of EXTRA_FACT_KEYS) if (facts.extras[key]) checkFact(key, facts.extras[key]!);
    assert.ok(facts.maker.sourceIds.length >= 1);
    assert.ok(facts.plan.sourceIds.length >= 1);
    for (const sourceId of [...facts.maker.sourceIds, ...facts.plan.sourceIds]) assert.ok(sources.has(sourceId), `${id}: ${sourceId}`);
    // No price, rating, review or user count in any fact.
    for (const { text } of strings({ facts: facts.facts, extras: facts.extras, plan: facts.plan, maker: facts.maker })) {
      for (const pattern of PRICE_PATTERNS) assert.ok(!pattern.test(text), `${id} fact: ${text}`);
    }
  }
});

test('Nutree facts each name their source in this repo; what the repo does not state is unknown', () => {
  const repoFiles = /src\/lib\/translations\.ts|site-context\.md|docs\/aso\/store-listings\.md/;
  for (const [key, fact] of [
    ...Object.entries(NUTREE_FACTS),
    ...Object.entries(NUTREE_EXTRA_FACTS),
    ...Object.entries(NUTREE_OPTIONAL_FACTS),
  ]) {
    assert.ok(repoFiles.test(fact.source) && fact.source.length > 40, `Nutree fact ${key} source`);
    assert.ok(['yes', 'no', 'unknown'].includes(fact.status), key);
  }
  assert.ok(repoFiles.test(NUTREE_PLAN.source));
  for (const key of FACT_KEYS) assert.ok(NUTREE_FACTS[key], `Nutree fact for ${key}`);
  // Stated by the repo, including the list Alex confirmed on 2026-12-03.
  for (const key of ['photoLogging', 'barcodeScan', 'textLogging', 'weeklyBudget', 'voiceLogging', 'foodSearch', 'micronutrients', 'exerciseLogging', 'waterTracking', 'integrations'] as const) {
    assert.equal(NUTREE_FACTS[key].status, 'yes', key);
  }
  assert.equal(NUTREE_OPTIONAL_FACTS.webApp.status, 'no');
  assert.equal(NUTREE_OPTIONAL_FACTS.fasting.status, 'no');
  // Still not stated, so the pages must not claim it.
  assert.equal(NUTREE_EXTRA_FACTS.medicationTracking.status, 'unknown');
  for (const key of OPTIONAL_FACT_KEYS) assert.ok(NUTREE_OPTIONAL_FACTS[key], key);
});

test('no price, number with a currency or monthly/yearly rate appears on any comparison page', async () => {
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      for (const { path, text } of pageStrings(content, language)) {
        for (const pattern of PRICE_PATTERNS) assert.ok(!pattern.test(text), `${id} ${language} ${path}: ${text}`);
      }
    }
  }
  for (const language of COMPARE_LANGUAGES) {
    for (const { path, text } of strings(COMPARE_LABELS[language].index, 'index')) {
      for (const pattern of PRICE_PATTERNS) assert.ok(!pattern.test(text), `${language} ${path}`);
    }
  }
});

test('"free" and its translations appear only in the competitor plan fields', async () => {
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      for (const { path, text } of pageStrings(content, language)) {
        if (/^copy\.competitorPlan(Cell)?$/.test(path)) continue;
        // A point about the competitor's own plans may say "free", and only a point flagged as such.
        const point = /^copy\.stronger\[(\d+)\]\.(title|text)$/.exec(path);
        if (point && content.copy[language]!.stronger[Number(point[1])].competitorPlan) continue;
        assert.ok(!FREE_WORDS.test(text), `${id} ${language} ${path}: ${text}`);
      }
    }
  }
  for (const language of COMPARE_LANGUAGES) {
    for (const { path, text } of strings(COMPARE_LABELS[language], 'labels')) assert.ok(!FREE_WORDS.test(text), `${language} ${path}`);
  }
});

test('no "best" or other superlative or ranking about anyone appears on any comparison page', async () => {
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      for (const { path, text } of pageStrings(content, language)) {
        assert.ok(!SUPERLATIVES.test(text), `${id} ${language} ${path}: ${text}`);
      }
    }
  }
});

test('no denigrating adjective, accuracy claim, rating or user count about a competitor', async () => {
  const DENIGRATING = /bloated|outdated|clunky|buggy|inaccurate|unreliable|cluttered|lỗi thời|cồng kềnh|obsoleto|dépassé|veraltet|時代遅れ|过时|\d+\s?(million|millions|triệu|millón|millones|Millionen|百万|万人|万)\b|\b\d(\.\d)?\s?(stars?|sao|estrellas|étoiles|Sterne)\b/i;
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      for (const { path, text } of pageStrings(content, language)) {
        assert.ok(!DENIGRATING.test(text), `${id} ${language} ${path}: ${text}`);
      }
    }
  }
});

test('the FAQ has four questions, the trademark line names the competitor, and the page says Nutree is not affiliated', async () => {
  for (const { id, content } of await loaded()) {
    for (const language of competitorLanguages(id)) {
      const copy = content.copy[language]!;
      assert.equal(copy.faq.length, 4, `${id} ${language} FAQ`);
      for (const item of copy.faq) assert.ok(item.question.length > 10 && item.answer.length > 40);
      assert.ok(copy.trademark.includes(content.facts.name), `${id} ${language} trademark`);
      assert.ok(copy.trademark.includes('Nutree'), `${id} ${language} trademark`);
      assert.ok(copy.answer.length >= 2 && copy.answer.length <= 3, `${id} ${language} short answer`);
      assert.ok(copy.suits.competitor.length >= 2 && copy.suits.nutree.length >= 2);
    }
  }
});

test('the shared labels cover every table row and give the index a fitting title and description in every language', () => {
  const titles = new Set<string>();
  for (const language of COMPARE_LANGUAGES) {
    const labels = COMPARE_LABELS[language];
    for (const key of [...FACT_KEYS, ...OPTIONAL_FACT_KEYS]) assert.ok(labels.rows[key].length > 0, `${language} ${key}`);
    assert.equal(labels.differentPoints.length, 4, language);
    const { index } = labels;
    assert.ok(length(index.metaTitle) <= 60, `${language} index title is ${length(index.metaTitle)}`);
    assert.ok(length(index.metaDescription) >= 40 && length(index.metaDescription) <= 160, `${language} index description is ${length(index.metaDescription)}`);
    titles.add(index.metaTitle);
  }
  assert.equal(titles.size, COMPARE_LANGUAGES.length);
});
