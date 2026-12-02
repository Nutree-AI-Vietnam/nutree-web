// Which blog languages have at least one published post, as a list such as ['vi', 'en', 'ja'].
// next.config.js puts it in NEXT_PUBLIC_BLOG_LIVE_LOCALES so client components (header, footer, language
// picker) can hide the link to an empty blog. Same folder convention as src/lib/blog-locales.ts:
// Vietnamese posts are the .mdx files in content/blog/, every other language's are in content/blog/<code>/.
// A draft counts only outside production, as in src/lib/blog.ts. tests/intl-blogs.test.ts checks that
// this agrees with blogHasPosts().
const fs = require('node:fs');
const path = require('node:path');

const BLOG_ROOT = 'content/blog';

function isDraft(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
  return frontmatter !== null && /^draft:\s*true\s*(?:#.*)?$/m.test(frontmatter[1]);
}

function hasPublishedPost(dir, includeDrafts) {
  if (!fs.existsSync(dir)) return false;
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.mdx'))
    .some((name) => includeDrafts || !isDraft(path.join(dir, name)));
}

function liveBlogLocales(rootDir = process.cwd(), includeDrafts = process.env.NODE_ENV !== 'production') {
  const root = path.join(rootDir, BLOG_ROOT);
  const locales = [];
  if (hasPublishedPost(root, includeDrafts)) locales.push('vi');
  if (fs.existsSync(root)) {
    for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
      if (entry.isDirectory() && /^[a-z]{2}$/.test(entry.name) && hasPublishedPost(path.join(root, entry.name), includeDrafts)) {
        locales.push(entry.name);
      }
    }
  }
  return locales;
}

module.exports = { liveBlogLocales };
