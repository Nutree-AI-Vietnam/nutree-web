import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import { CompareIndexPage } from '../src/components/compare/CompareIndexPage';
import { ComparePage } from '../src/components/compare/ComparePage';
import { COMPARE_CONTENT, competitorName } from '../src/lib/compare/content';
import {
  COMPARE_LANGUAGES,
  COMPETITOR_IDS,
  compareAlternates,
  compareFromPath,
  compareIndexAlternates,
  compareIndexAvailable,
  compareIndexFromPath,
  compareIndexPath,
  comparePath,
  compareParams,
  competitorForSlug,
  competitorLanguages,
  competitorsIn,
} from '../src/lib/compare/registry';
import { COMPARE_LABELS } from '../src/lib/compare/labels';
import { NUTREE_FACTS } from '../src/lib/compare/nutree-facts';
import { intlLanguageFromPath, INTL_LANGUAGES } from '../src/lib/intl-languages';
import { isNoindexLocale } from '../src/lib/noindex-locales';
import { getRouteLocale, languageSwitchHref } from '../src/lib/route-locale';
import { hrefsFromHtml } from './quiz-link';

/** The languages beyond vi and en that comparison pages are written in. */
const INTL_COMPARE_LANGUAGES = COMPARE_LANGUAGES.filter((language) => language !== 'vi' && language !== 'en');

const NUTREE_LANGUAGE_COUNT = NUTREE_FACTS.languages.detail?.split(',').length ?? 0;

const STABLE_H2_IDS = [
  'short-answer',
  'at-a-glance',
  'where-stronger',
  'what-nutree-does-differently',
  'price-model',
  'who-each-suits',
  'faq',
] as const;

const SEVEN_LANGUAGE_PHRASES = [
  'seven languages',
  'Nutree’s seven',
  "Nutree's seven",
  'bảy ngôn ngữ',
  'siete idiomas',
  'sept langues',
  'sieben Sprachen',
  '7言語',
  '七种语言',
  'Nutree runs in seven',
  'Nutree có bảy',
  'Nutree funciona en siete',
  'Nutree en propose sept',
  'Nutree läuft in sieben',
  'Nutreeは7言語',
  'Nutree 支持七种',
];

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') {
    out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
    return out;
  }
  if (typeof value === 'function') {
    try {
      const result = (value as (...args: unknown[]) => unknown)('Competitor', '3 December 2026');
      if (typeof result === 'string') out.push(result);
    } catch {
      // Labels that need a different argument shape are covered by the rendered page.
    }
    return out;
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectStrings(item, out);
  }
  return out;
}

test('the documented URLs: /so-sanh for Vietnamese, /en/compare for English, /<lang>/compare for the rest', () => {
  assert.equal(compareIndexPath('vi'), '/so-sanh');
  assert.equal(compareIndexPath('en'), '/en/compare');
  for (const language of INTL_COMPARE_LANGUAGES) assert.equal(compareIndexPath(language), `/${language}/compare`);
  assert.equal(comparePath('myfitnesspal', 'vi'), '/so-sanh/myfitnesspal-alternative');
  assert.equal(comparePath('myfitnesspal', 'en'), '/en/compare/myfitnesspal-alternative');
  assert.equal(comparePath('myfitnesspal', 'ja'), '/ja/compare/myfitnesspal-alternative');
});

test('MyFitnessPal has a page in all seven languages', () => {
  assert.deepEqual([...competitorLanguages('myfitnesspal')].sort(), [...COMPARE_LANGUAGES].sort());
});

test('hreflang lists the competitor’s indexed languages, plus x-default', () => {
  for (const id of COMPETITOR_IDS) {
    const languages = competitorLanguages(id);
    const indexed = languages.filter((language) => !isNoindexLocale(language));
    const alternates = compareAlternates(id);
    assert.deepEqual(Object.keys(alternates).filter((key) => key !== 'x-default').sort(), [...indexed].sort(), id);
    for (const language of indexed) assert.equal(alternates[language], comparePath(id, language));
    for (const language of languages) {
      if (isNoindexLocale(language)) assert.equal(alternates[language], undefined, `${id} ${language}`);
    }
    assert.equal(alternates['x-default'], comparePath(id, languages.includes('en') ? 'en' : languages[0]), id);
  }
  const indexes = compareIndexAlternates();
  assert.deepEqual(
    Object.keys(indexes).filter((key) => key !== 'x-default').sort(),
    COMPARE_LANGUAGES.filter(compareIndexAvailable).filter((language) => !isNoindexLocale(language)).sort(),
  );
});

test('a path maps back to its competitor and language, and unknown slugs match nothing', () => {
  for (const id of COMPETITOR_IDS) {
    for (const language of competitorLanguages(id)) {
      assert.deepEqual(compareFromPath(comparePath(id, language)), { id, language });
      assert.deepEqual(compareFromPath(`${comparePath(id, language)}/`), { id, language });
      assert.equal(competitorForSlug(comparePath(id, language).split('/').pop()!, language), id);
    }
  }
  for (const language of COMPARE_LANGUAGES) assert.equal(compareIndexFromPath(compareIndexPath(language)), language);
  assert.equal(compareFromPath('/en/compare/no-such-app-alternative'), undefined);
  assert.equal(compareFromPath('/en/blog'), undefined);
  assert.equal(competitorForSlug('no-such-app-alternative', 'en'), undefined);
  const params = compareParams(INTL_LANGUAGES);
  assert.equal(params.length, COMPETITOR_IDS.flatMap((id) => competitorLanguages(id).filter((l) => (INTL_LANGUAGES as readonly string[]).includes(l))).length);
});

test('the five other languages own their compare pages, and Vietnamese and English have a fixed locale', () => {
  for (const id of COMPETITOR_IDS) {
    for (const language of competitorLanguages(id)) {
      const path = comparePath(id, language);
      if ((INTL_LANGUAGES as readonly string[]).includes(language)) {
        assert.equal(intlLanguageFromPath(path), language);
        assert.equal(getRouteLocale(path), undefined);
      }
      // A competitor exists only in the languages it declares (a regional app may have no Vietnamese page).
      if (language === 'vi' || language === 'en') assert.equal(getRouteLocale(path), language);
    }
  }
  for (const language of INTL_COMPARE_LANGUAGES) assert.equal(intlLanguageFromPath(compareIndexPath(language)), language);
  // The other site languages have no comparison pages yet.
  assert.equal(intlLanguageFromPath('/ko/compare'), undefined);
  assert.equal(intlLanguageFromPath('/es/compare/no-such-app-alternative'), undefined);
  assert.equal(intlLanguageFromPath('/es/compare/myfitnesspal-alternative/extra'), undefined);
  assert.equal(getRouteLocale('/so-sanh'), 'vi');
  assert.equal(getRouteLocale('/en/compare'), 'en');
});

test('the language picker keeps the visitor on the same comparison, or the index when it has no twin', () => {
  for (const id of COMPETITOR_IDS) {
    for (const from of competitorLanguages(id)) {
      for (const target of ['vi', 'en'] as const) {
        const expected = competitorLanguages(id).includes(target)
          ? comparePath(id, target)
          : compareIndexAvailable(target)
            ? compareIndexPath(target)
            : target === 'en'
              ? '/en'
              : '/';
        assert.equal(languageSwitchHref(comparePath(id, from), target), expected, `${id} ${from} to ${target}`);
      }
    }
  }
  for (const from of COMPARE_LANGUAGES) {
    assert.equal(languageSwitchHref(compareIndexPath(from), 'vi'), '/so-sanh');
    assert.equal(languageSwitchHref(compareIndexPath(from), 'en'), '/en/compare');
  }
});

test('the sitemap contains every comparison page and index, with hreflang for the competitor’s languages only', () => {
  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  for (const id of COMPETITOR_IDS) {
    const indexed = competitorLanguages(id).filter((language) => !isNoindexLocale(language));
    for (const language of competitorLanguages(id)) {
      const url = `https://nutreeai.com${comparePath(id, language)}`;
      if (isNoindexLocale(language)) {
        assert.equal(byUrl.has(url), false, `${id} ${language} should be out of the sitemap`);
        continue;
      }
      const entry = byUrl.get(url);
      assert.ok(entry, `${id} ${language} missing from the sitemap`);
      const languages = (entry.alternates?.languages ?? {}) as Record<string, string>;
      assert.deepEqual(
        Object.keys(languages).filter((key) => key !== 'x-default').sort(),
        [...indexed].sort(),
      );
    }
  }
  for (const language of COMPARE_LANGUAGES.filter(compareIndexAvailable)) {
    const listed = byUrl.has(`https://nutreeai.com${compareIndexPath(language)}`);
    assert.equal(listed, !isNoindexLocale(language), `${language} index`);
  }
  const urls = entries.map((entry) => entry.url);
  assert.equal(new Set(urls).size, urls.length, 'duplicate sitemap URLs');
});

test('the index lists each competitor once per language, and only where it has a page', () => {
  for (const language of COMPARE_LANGUAGES.filter(compareIndexAvailable)) {
    const ids = competitorsIn(language);
    assert.equal(new Set(ids).size, ids.length);
    const html = renderToStaticMarkup(CompareIndexPage({ language }));
    for (const id of COMPETITOR_IDS) {
      const href = `href="${comparePath(id, language)}"`;
      const count = html.split(href).length - 1;
      assert.equal(count, ids.includes(id) ? 1 : 0, `${id} in the ${language} index`);
      if (ids.includes(id)) assert.ok(html.includes(competitorName(id, language)));
    }
    assert.equal(html.split('<h1').length - 1, 1, `${language} index h1`);
  }
});

test('a rendered page has one h1, links competitors only in the sources with rel="nofollow noopener", and no price', async () => {
  for (const id of COMPETITOR_IDS) {
    const { facts } = await COMPARE_CONTENT[id].content();
    for (const language of competitorLanguages(id)) {
      const html = renderToStaticMarkup(await ComparePage({ id, language }));
      assert.equal(html.split('<h1').length - 1, 1, `${id} ${language} h1`);
      const anchors = [...html.matchAll(/<a [^>]*>/g)].map((match) => match[0]);
      const competitorHosts = facts.officialDomains;
      const external = anchors.filter((tag) => {
        const href = /href="([^"]*)"/.exec(tag)?.[1] ?? '';
        return competitorHosts.some((domain) => href.includes(domain));
      });
      assert.equal(external.length, facts.sources.filter((s) => competitorHosts.some((d) => s.url.includes(d))).length, `${id} ${language}`);
      for (const tag of external) assert.match(tag, /rel="nofollow noopener"/);
      // Store listings of the competitor are also only in the sources list.
      const storeLinks = anchors.filter((tag) => /apps\.apple\.com\/[a-z]{2}\/app\/myfitnesspal|play\.google\.com\/store\/apps\/details\?id=com\.myfitnesspal/.test(tag));
      for (const tag of storeLinks) assert.match(tag, /rel="nofollow noopener"/);
      assert.ok(html.includes('id="sources"'));
      for (const headingId of STABLE_H2_IDS) {
        assert.ok(html.includes(`id="${headingId}"`), `${id} ${language} missing h2 id ${headingId}`);
      }
      const quizLinks = hrefsFromHtml(html).filter((href) => {
        try {
          return new URL(href, 'https://nutreeai.com').hostname === 'quiz.nutreeai.com';
        } catch {
          return false;
        }
      });
      assert.equal(quizLinks.length, 0, `${id} ${language} quiz link`);
      assert.match(html, /apps\.apple\.com/);
      assert.match(html, /play\.google\.com/);
      assert.match(html, /data-cta-placement="compare_cta"/);
      assert.ok(!/[$€£¥₫]\s?\d|\d\s?[$€£¥₫]/.test(html.replace(/<[^>]*>/g, ' ')), `${id} ${language} price in markup`);
    }
  }
});

test('compare copy stays consistent with Nutree’s 16 app languages', async () => {
  assert.equal(NUTREE_LANGUAGE_COUNT, 16);
  for (const language of COMPARE_LANGUAGES) {
    const labels = COMPARE_LABELS[language];
    const labelText = collectStrings(labels).join('\n');
    assert.ok(labelText.includes('16'), `${language} labels should name 16 languages`);
    for (const phrase of SEVEN_LANGUAGE_PHRASES) {
      assert.equal(labelText.includes(phrase), false, `${language} labels still say ${phrase}`);
    }
  }
  for (const id of COMPETITOR_IDS) {
    const { copy } = await COMPARE_CONTENT[id].content();
    for (const language of competitorLanguages(id)) {
      const text = collectStrings(copy[language]).join('\n');
      for (const phrase of SEVEN_LANGUAGE_PHRASES) {
        assert.equal(text.includes(phrase), false, `${id} ${language} still says ${phrase}`);
      }
    }
  }
});
