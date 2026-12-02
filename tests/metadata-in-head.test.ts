import assert from 'node:assert/strict';
import { test } from 'node:test';
import nextConfig from '../next.config.js';

const base = process.env.BASE_URL?.replace(/\/$/, '');
const http = { skip: base ? false : 'set BASE_URL to check rendered HTML' } as const;

const GOOGLEBOT =
  'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
const CHROME =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// Search engines read these from <head> only. The Vietnamese pages render per request, and Next
// streams metadata into <body> for any client that `htmlLimitedBots` does not match.
const HEAD_ONLY_TAGS = ['<title>', 'name="description"', 'rel="canonical"', 'name="robots"', 'property="og:title"'];

test('no client gets streamed metadata', () => {
  const pattern = (nextConfig as { htmlLimitedBots?: RegExp }).htmlLimitedBots;
  assert.ok(pattern instanceof RegExp, 'next.config.js must set htmlLimitedBots');
  for (const userAgent of [GOOGLEBOT, CHROME, 'coccocbot-web/1.0', '']) {
    assert.ok(pattern.test(userAgent), `htmlLimitedBots must match "${userAgent}"`);
  }
});

for (const path of ['/', '/blog', '/faq', '/pricing', '/en']) {
  for (const [name, userAgent] of [['Googlebot', GOOGLEBOT], ['Chrome', CHROME]] as const) {
    test(`${path} keeps its metadata in <head> for ${name}`, http, async () => {
      const response = await fetch(`${base}${path}`, { headers: { 'user-agent': userAgent }, redirect: 'manual' });
      assert.equal(response.status, 200);
      const html = await response.text();
      const headEnd = html.indexOf('</head>');
      assert.ok(headEnd > 0, 'the page has a <head>');
      for (const tag of HEAD_ONLY_TAGS) {
        const at = html.indexOf(tag);
        assert.ok(at >= 0 && at < headEnd, `${tag} must be inside <head>`);
      }
    });
  }
}
