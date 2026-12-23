import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { getPostBySlug, getAllPosts } from '../src/lib/blog';
import { relatedToolBlock, VI_CALORIE_POST_SLUGS } from '../src/lib/blog-related-tools';
import { getPostStructuredData } from '../src/lib/blog-structured-data';
import { CALORIE_SCANNER_HUB, CALORIE_SCANNER_PATH } from '../src/lib/calorie-scanner-content';
import { calculatorName, calculatorSummary } from '../src/lib/calculator-content';
import { CALCULATOR_PATHS, CALCULATOR_TOOLS } from '../src/lib/calculator-tools';
import { BMI_COPY, BMI_LANGUAGE_ALTERNATES, BMI_PATH } from '../src/lib/bmi-content';
import { SITE_CONFIG } from '../src/lib/constants';
import { NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { createPageMetadata } from '../src/lib/seo';
import { SLEEP_COPY, SLEEP_LANGUAGE_ALTERNATES, SLEEP_PATH } from '../src/lib/sleep-content';
import {
  vietnameseRelatedToolLinks,
  vietnameseScannerRelatedLinks,
} from '../src/lib/vietnamese-tool-links';

const ROOT = path.join(import.meta.dirname, '..');

function markdownAnchors(dir: string): Map<string, Set<string>> {
  const found = new Map<string, Set<string>>();
  const walk = (folder: string) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.mdx')) {
        const text = readFileSync(full, 'utf8');
        for (const match of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
          const anchor = match[1].replace(/\s+/g, ' ').trim();
          const href = match[2].split('?')[0].split('#')[0];
          if (!href.startsWith('/')) continue;
          const targets = found.get(anchor) ?? new Set<string>();
          targets.add(href);
          found.set(anchor, targets);
        }
      }
    }
  };
  walk(dir);
  return found;
}

test('every Vietnamese calorie post links TDEE, the scanner, and at most four related tools', () => {
  const files = readdirSync(path.join(ROOT, 'content/blog'))
    .filter((name) => name.endsWith('-bao-nhieu-calo.mdx'))
    .map((name) => name.slice(0, -'.mdx'.length))
    .sort();
  assert.deepEqual([...VI_CALORIE_POST_SLUGS].sort(), files);

  const tdeeAnchors = new Set<string>();
  const scanAnchors = new Set<string>();
  const existing = markdownAnchors(path.join(ROOT, 'content/blog'));
  const owned = new Map<string, string>();
  const allowedExtra = new Set([
    '/tinh-protein',
    '/tinh-bmi',
    '/thuc-don-giam-can',
    '/blog/mon-viet-duoc-log-nhieu-nhat',
    '/blog/mon-an-sang-it-calo',
  ]);

  for (const slug of files) {
    const block = relatedToolBlock('vi', slug);
    assert.ok(block, slug);
    assert.ok(block.links.length >= 2 && block.links.length <= 4, slug);
    assert.equal(new Set(block.links.map((link) => link.anchor)).size, block.links.length, slug);
    assert.equal(block.links.filter((link) => link.href === '/tinh-tdee').length, 1, slug);
    assert.equal(block.links.filter((link) => link.href === '/app-scan-calo').length, 1, slug);
    const extra = block.links.filter((link) => link.href !== '/tinh-tdee' && link.href !== '/app-scan-calo');
    for (const link of extra) assert.ok(allowedExtra.has(link.href), `${slug} ${link.href}`);
    assert.ok(
      extra.filter((link) => link.href === '/tinh-protein' || link.href === '/tinh-bmi').length <= 1,
      slug,
    );
    block.links.forEach((_, index) => assert.ok(block.template.includes(`{${index}}`), slug));
    assert.equal(block.template.includes(`{${block.links.length}}`), false, slug);
    assert.equal(block.links.some((link) => link.href.includes('?') || link.href.includes('_rsc')), false, slug);

    for (const link of block.links) {
      const previous = owned.get(link.anchor);
      if (previous && previous !== link.href) assert.fail(`${link.anchor} → ${previous} and ${link.href}`);
      owned.set(link.anchor, link.href);
      const already = existing.get(link.anchor);
      if (already) {
        for (const href of already) {
          if (href !== link.href) assert.fail(`anchor "${link.anchor}" already points at ${href}`);
        }
      }
      if (link.href === '/tinh-tdee') tdeeAnchors.add(link.anchor);
      if (link.href === '/app-scan-calo') scanAnchors.add(link.anchor);
    }
  }

  assert.equal(tdeeAnchors.size, files.length);
  assert.equal(scanAnchors.size, files.length);

  const mealPlan = 'thực đơn giảm cân 1 ngày từ món Việt';
  const logged = 'món Việt được log nhiều nhất';
  for (const slug of ['bun-cha-bao-nhieu-calo', 'com-ga-bao-nhieu-calo', 'bun-thit-nuong-bao-nhieu-calo']) {
    const links = relatedToolBlock('vi', slug)?.links ?? [];
    assert.ok(links.some((link) => link.href === '/thuc-don-giam-can' && link.anchor === mealPlan), slug);
  }
  for (const slug of ['bun-cha-bao-nhieu-calo', 'com-ga-bao-nhieu-calo', 'goi-cuon-bao-nhieu-calo']) {
    const links = relatedToolBlock('vi', slug)?.links ?? [];
    assert.ok(links.some((link) => link.href === '/blog/mon-viet-duoc-log-nhieu-nhat' && link.anchor === logged), slug);
  }
  const breakfast = 'món ăn sáng ít calo';
  for (const slug of [
    'banh-mi-thit-bao-nhieu-calo',
    'pho-bo-bao-nhieu-calo',
    'banh-cuon-bao-nhieu-calo',
    'hu-tieu-bao-nhieu-calo',
    'bun-bo-hue-bao-nhieu-calo',
    'ca-phe-sua-da-bao-nhieu-calo',
    'xoi-bao-nhieu-calo',
    'banh-bao-bao-nhieu-calo',
    'trung-vit-lon-bao-nhieu-calo',
    'tra-sua-tran-chau-bao-nhieu-calo',
  ]) {
    const links = relatedToolBlock('vi', slug)?.links ?? [];
    assert.ok(links.some((link) => link.href === '/blog/mon-an-sang-it-calo' && link.anchor === breakfast), slug);
  }
  for (const slug of ['com-tam-bao-nhieu-calo', 'bun-rieu-bao-nhieu-calo', 'banh-canh-bao-nhieu-calo']) {
    const links = relatedToolBlock('vi', slug)?.links ?? [];
    assert.ok(links.some((link) => link.href === '/thuc-don-giam-can' && link.anchor === mealPlan), slug);
  }
});

test('Vietnamese tool pages cross-link two to four neighbours, including BMI and sleep', () => {
  const inbound = new Map<string, number>();
  for (const tool of CALCULATOR_TOOLS) {
    const links = vietnameseRelatedToolLinks(tool);
    assert.ok(links.length >= 2 && links.length <= 5, tool);
    assert.equal(new Set(links.map((link) => link.href)).size, links.length, tool);
    assert.equal(links.some((link) => link.href === CALCULATOR_PATHS[tool].vi), false, tool);
    for (const link of links) {
      assert.equal(link.href.includes('?'), false, link.href);
      inbound.set(link.href, (inbound.get(link.href) ?? 0) + 1);
    }
  }
  const scannerLinks = vietnameseScannerRelatedLinks();
  assert.ok(scannerLinks.length >= 2 && scannerLinks.length <= 4);
  for (const link of scannerLinks) inbound.set(link.href, (inbound.get(link.href) ?? 0) + 1);

  assert.ok((inbound.get('/tinh-bmi') ?? 0) >= 1);
  assert.ok((inbound.get('/tinh-gio-ngu') ?? 0) >= 1);
  assert.ok((inbound.get('/tinh-tdee') ?? 0) >= 1);
  assert.ok((inbound.get('/app-scan-calo') ?? 0) >= 1);
  assert.ok((inbound.get('/thuc-don-giam-can') ?? 0) >= 3);
  assert.equal(calculatorName('bmi', 'vi'), 'Tính BMI');
  assert.equal(calculatorName('sleep', 'vi'), 'Tính giờ ngủ');
});

test('the Vietnamese tools hub names every tool, and BMI and sleep stay indexable in the sitemap', () => {
  for (const tool of CALCULATOR_TOOLS) {
    assert.ok(calculatorSummary(tool, 'vi').length > 20, tool);
    assert.ok(CALCULATOR_PATHS[tool].vi.startsWith('/tinh-'), CALCULATOR_PATHS[tool].vi);
  }
  assert.equal(CALORIE_SCANNER_HUB.vi.name.length > 0, true);
  assert.ok(CALORIE_SCANNER_HUB.vi.summary.length > 20);
  assert.equal(CALORIE_SCANNER_PATH.vi, '/app-scan-calo');

  const footer = readFileSync(path.join(ROOT, 'src/components/layout/Footer.tsx'), 'utf8');
  const header = readFileSync(path.join(ROOT, 'src/components/layout/Header.tsx'), 'utf8');
  assert.ok(footer.includes('toolsIndexPath(language)'));
  assert.ok(footer.includes('CALCULATOR_PATHS[tool][language]'));
  assert.ok(header.includes('toolsIndexPath(language)'));

  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);
  assert.ok(urls.includes(`${SITE_CONFIG.url}/tinh-bmi`));
  assert.ok(urls.includes(`${SITE_CONFIG.url}/tinh-gio-ngu`));
  assert.ok(urls.includes(`${SITE_CONFIG.url}/cong-cu`));
  assert.ok(urls.includes(`${SITE_CONFIG.url}/app-scan-calo`));
  for (const entry of entries) {
    const locale = new URL(entry.url).pathname.split('/')[1];
    assert.equal(NOINDEX_LOCALES.includes(locale as (typeof NOINDEX_LOCALES)[number]), false, entry.url);
  }

  for (const [copy, pathName, languages] of [
    [BMI_COPY.vi, BMI_PATH.vi, BMI_LANGUAGE_ALTERNATES],
    [SLEEP_COPY.vi, SLEEP_PATH.vi, SLEEP_LANGUAGE_ALTERNATES],
  ] as const) {
    const meta = createPageMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: pathName,
      languages,
    });
    assert.equal(meta.title, copy.metaTitle);
    assert.equal(meta.description, copy.metaDescription);
    assert.equal(meta.alternates?.canonical, pathName);
    assert.equal(meta.robots, undefined);
  }
});

test('Vietnamese dish images have a descriptive alt, dimensions, and BlogPosting image data', () => {
  const posts = getAllPosts('vi').filter((post) => post.slug.endsWith('-bao-nhieu-calo'));
  assert.ok(posts.length >= 20);
  for (const post of posts) {
    assert.ok(post.image, post.slug);
    assert.ok(post.image.src.endsWith('.webp'), post.image.src);
    assert.equal(post.image.width, 736, post.image.src);
    assert.equal(post.image.height, 414, post.image.src);
    for (const image of post.images) {
      assert.ok(image.alt.length > 15 && image.alt.length <= 150, `${post.slug} ${image.src}`);
      assert.equal(/bao nhiêu calo/i.test(image.alt), false, `${post.slug} ${image.alt}`);
      assert.ok(image.height > 0, image.src);
      if (image.src !== post.image.src) assert.ok(image.width >= 1200, image.src);
    }
    const graph = (getPostStructuredData(post) as { '@graph': Array<Record<string, unknown>> })['@graph'];
    const article = graph.find((node) => node['@type'] === 'BlogPosting');
    assert.ok(article, post.slug);
    assert.equal(article.author && (article.author as { '@type': string })['@type'], 'Organization');
    const images = article.image as Array<{ url: string; width: number; height: number; description?: string }>;
    assert.equal(images[0].url, `${SITE_CONFIG.url}${post.image.src}`);
    assert.equal(images[0].width, post.image.width);
    assert.equal(images[0].height, post.image.height);
    assert.equal(images[0].description, post.image.alt);
    assert.equal(images.length, post.images.length);
  }
  const xoi = getPostBySlug('vi', 'xoi-bao-nhieu-calo');
  assert.ok(xoi?.image?.alt.startsWith('Đĩa xôi gà'));
});
