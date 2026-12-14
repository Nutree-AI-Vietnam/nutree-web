/**
 * Rewrite src/lib/sitemap-lastmod-map.ts from a full git history.
 * Run from a non-shallow clone. Uncommitted files are dated with the calendar day
 * of this run, because that is the day they are committed. Everything else keeps
 * its last commit day. The sitemap build never calls this script.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import * as sitemapMod from '../src/app/sitemap';
import { sourceFilesForSitemapPath } from '../src/lib/sitemap-lastmod';

type SitemapFn = () => Array<{ url: string }>;
const exported = sitemapMod.default as SitemapFn | { default: SitemapFn };
const sitemap: SitemapFn = typeof exported === 'function' ? exported : exported.default;

const output = execFileSync('git', ['log', '--pretty=format:%cs', '--name-only'], {
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
});
const dates = new Map<string, string>();
let current: string | undefined;
for (const line of output.split('\n')) {
  if (!line) {
    current = undefined;
    continue;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(line)) {
    current = line;
    continue;
  }
  if (current && !dates.has(line)) dates.set(line, current);
}

const dirty = new Set<string>();
const status = execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' });
for (const line of status.split('\n')) {
  if (!line.trim()) continue;
  const path = line.slice(3).trim();
  dirty.add(path.includes(' -> ') ? path.split(' -> ').pop()!.trim() : path);
}

const files = new Set<string>();
const entries = sitemap();
for (const entry of entries) {
  const pathname = new URL(entry.url).pathname;
  if (pathname.includes('/blog')) continue;
  for (const file of sourceFilesForSitemapPath(pathname)) files.add(file);
}

const contentDay = new Date().toISOString().slice(0, 10);
const map: Record<string, string> = {};
const missing: string[] = [];
for (const file of [...files].sort()) {
  if (dirty.has(file)) map[file] = contentDay;
  else if (dates.has(file)) map[file] = dates.get(file)!;
  else missing.push(file);
}

if (missing.length > 0) {
  console.error('No commit date for:\n' + missing.join('\n'));
  process.exit(1);
}

const body = `/**
 * Last commit date (YYYY-MM-DD) of each file the sitemap uses to date a route.
 * Generated from a full git history by scripts/write-sitemap-lastmod-map.mts.
 * A shallow build (Vercel) reads this instead of git log or a file mtime, so a
 * deploy does not stamp every URL with the deploy day. Do not fill a missing
 * file with today's date.
 */
export const SITEMAP_FILE_DATES: Record<string, string> = ${JSON.stringify(map, null, 2)};
`;
writeFileSync(new URL('../src/lib/sitemap-lastmod-map.ts', import.meta.url), body);
console.log(`wrote ${Object.keys(map).length} file dates`);
