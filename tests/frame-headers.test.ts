import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EMBED_ALLOW, FRAME_BLOCKING, buildHeaderEntries } from '../src/lib/frame-headers.js';

const entries = buildHeaderEntries({ agentDiscoveryLinkHeader: 'test-link' });

function headersFor(source: string) {
  const entry = entries.find((item) => item.source === source);
  assert.ok(entry, `missing headers for ${source}`);
  return entry.headers;
}

function hasHeader(headers: Array<{ key: string; value: string }>, key: string, value?: string) {
  const match = headers.find((header) => header.key.toLowerCase() === key.toLowerCase());
  if (!match) return false;
  return value === undefined ? true : match.value === value;
}

test('embed routes allow framing, send noindex, and never set X-Frame-Options', () => {
  const headers = headersFor('/embed/:tool(tdee|bmi|macro)');
  assert.deepEqual(headers, EMBED_ALLOW);
  assert.equal(hasHeader(headers, 'Content-Security-Policy', 'frame-ancestors *'), true);
  assert.equal(hasHeader(headers, 'X-Robots-Tag', 'noindex'), true);
  assert.equal(hasHeader(headers, 'X-Frame-Options'), false);
});

test('non-embed routes block framing with XFO and CSP', () => {
  const headers = headersFor('/:path((?!_next/|embed/).*)');
  assert.deepEqual(headers, FRAME_BLOCKING);
  assert.equal(hasHeader(headers, 'X-Frame-Options', 'SAMEORIGIN'), true);
  assert.equal(hasHeader(headers, 'Content-Security-Policy', "frame-ancestors 'self'"), true);
});

test('homepage keeps discovery Link header and also blocks framing', () => {
  const headers = headersFor('/');
  assert.equal(hasHeader(headers, 'Link', 'test-link'), true);
  assert.equal(hasHeader(headers, 'X-Frame-Options', 'SAMEORIGIN'), true);
  assert.equal(hasHeader(headers, 'Content-Security-Policy', "frame-ancestors 'self'"), true);
});

test('catch-all source excludes _next and embed so those paths are not frame-blocked by it', () => {
  const catchAll = entries.find((item) => item.source.includes('?!_next'));
  assert.ok(catchAll);
  assert.match(catchAll.source, /embed/);
  assert.match(catchAll.source, /_next/);
});
