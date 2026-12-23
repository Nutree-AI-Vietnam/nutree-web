import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { getAllPosts, getPostBySlug } from '../src/lib/blog';
import { relatedToolBlock } from '../src/lib/blog-related-tools';
import { BLOG_LOCALE_LIST, BLOG_LOCALES } from '../src/lib/blog-locales';
import { isNoindexLocale } from '../src/lib/noindex-locales';

const ROOT = path.join(import.meta.dirname, '..');

function inlineHrefs(locale: (typeof BLOG_LOCALE_LIST)[number], slug: string): Set<string> {
  const file = path.join(ROOT, BLOG_LOCALES[locale].contentDir, `${slug}.mdx`);
  const text = readFileSync(file, 'utf8');
  return new Set([...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((match) => match[1].split('?')[0].split('#')[0]));
}

test('related tool blocks stay within four unique links and only target indexable sitemap routes', () => {
  const urls = new Set(sitemap().map((entry) => new URL(entry.url).pathname));

  for (const locale of BLOG_LOCALE_LIST) {
    for (const post of getAllPosts(locale)) {
      const block = relatedToolBlock(locale, post.slug);
      if (!block) continue;
      assert.ok(block.links.length >= 1 && block.links.length <= 4, `${locale}:${post.slug}`);
      assert.equal(new Set(block.links.map((link) => link.href)).size, block.links.length, `${locale}:${post.slug}`);
      assert.equal(new Set(block.links.map((link) => link.anchor)).size, block.links.length, `${locale}:${post.slug}`);
      block.links.forEach((_, index) => assert.ok(block.template.includes(`{${index}}`), `${locale}:${post.slug}`));
      assert.equal(block.template.includes(`{${block.links.length}}`), false, `${locale}:${post.slug}`);
      for (const link of block.links) {
        assert.equal(
          new URL(link.href, 'https://nutreeai.com').hostname !== 'quiz.nutreeai.com',
          true,
          link.href
        );
        assert.equal(/\b(free|gratis|miễn phí)\b/i.test(`${link.anchor} ${block.template} ${block.heading}`), false);
        assert.ok(urls.has(link.href), `${locale}:${post.slug} missing sitemap ${link.href}`);
        const first = link.href.split('/')[1];
        assert.equal(isNoindexLocale(first), false, link.href);
      }
    }
  }
});

test('Vietnamese explainers link the named tools, including macro on TDEE and deficit posts', () => {
  const protein = relatedToolBlock('vi', 'an-bao-nhieu-protein-de-giam-mo');
  assert.ok(protein);
  assert.deepEqual(
    protein.links.map((link) => link.href),
    ['/tinh-protein', '/tinh-macro', '/tinh-tdee']
  );
  assert.ok(relatedToolBlock('vi', 'tdee-la-gi')?.links.some((link) => link.href === '/tinh-macro'));
  assert.ok(relatedToolBlock('vi', 'tham-hut-calo-la-gi')?.links.some((link) => link.href === '/tinh-macro'));
  assert.ok(getPostBySlug('vi', 'an-bao-nhieu-protein-de-giam-mo'));
});

test('English sleep and protein posts get the requested calculator blocks', () => {
  assert.deepEqual(
    relatedToolBlock('en', 'does-lack-of-sleep-make-you-hungry')?.links.map((link) => link.href),
    ['/en/sleep-calculator', '/en/calorie-deficit-calculator']
  );
  assert.deepEqual(
    relatedToolBlock('en', 'how-much-protein-per-day-to-lose-weight')?.links.map((link) => link.href),
    ['/en/protein-calculator', '/en/macro-calculator', '/en/calorie-deficit-calculator']
  );
});

test('every Spanish post gets a related-tool block that only adds calculators not already linked inline', () => {
  const slugs = readdirSync(path.join(ROOT, 'content/blog/es'))
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => name.slice(0, -'.mdx'.length))
    .sort();
  assert.deepEqual(slugs, [
    'como-calcular-deficit-calorico',
    'cuantas-calorias-tiene-una-taza-de-arroz-cocido',
    'cuanto-aceite-absorben-las-papas-fritas',
    'perder-grasa-y-perder-peso-es-lo-mismo',
    'que-es-el-tdee-y-como-calcularlo',
  ]);

  const allowed = new Set([
    '/es/calorie-deficit-calculator',
    '/es/tdee-calculator',
    '/es/protein-calculator',
    '/es/macro-calculator',
    '/es/calories-burned-calculator',
  ]);

  for (const slug of slugs) {
    const block = relatedToolBlock('es', slug);
    assert.ok(block, slug);
    assert.ok(block.links.length >= 1 && block.links.length <= 4, slug);
    const inline = inlineHrefs('es', slug);
    for (const link of block.links) {
      assert.ok(allowed.has(link.href), `${slug} ${link.href}`);
      assert.equal(inline.has(link.href), false, `${slug} repeats inline ${link.href}`);
    }
  }
});
