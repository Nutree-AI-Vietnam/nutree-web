import assert from 'node:assert/strict';
import { test, expect } from '@playwright/test';

const APP_ORIGIN = process.env.EMBED_APP_ORIGIN ?? 'http://127.0.0.1:3000';
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'http://127.0.0.1:8791';

/**
 * Loads /embed with ref=embed while intercepting the baked PostHog host (dummy key from
 * the production build). Asserts embed_widget_loaded includes the referrer host.
 */
test('embed_widget_loaded fires to dummy PostHog host with referrer', async ({ page }) => {
  const bodies: string[] = [];

  await page.route(`${POSTHOG_HOST}/**`, async (route) => {
    const request = route.request();
    bodies.push(`${request.method()} ${request.url()}\n${request.postData() ?? ''}`);
    const url = request.url();
    if (url.includes('config.js')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: '/* mock posthog config */',
        headers: { 'Access-Control-Allow-Origin': '*' },
      });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"status":1}',
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      },
    });
  });

  await page.setExtraHTTPHeaders({
    Referer: 'https://publisher.example/article-page?token=secret#frag',
  });
  await page.goto(`${APP_ORIGIN}/embed/tdee?lang=vi&ref=embed`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('form')).toBeVisible();

  await expect.poll(() => bodies.join('\n'), { timeout: 20_000 }).toMatch(/embed_widget_loaded/);

  const joined = bodies.join('\n');
  assert.match(joined, /embed_widget_loaded/);
  assert.match(joined, /tdee/);
  assert.match(joined, /"lang"\s*:\s*"vi"|lang%22%3A%22vi|lang\":\"vi/);
  assert.ok(
    joined.includes('publisher.example') || joined.includes('publisher.example%2F'),
    `expected referrer host in PostHog payload, got: ${joined.slice(0, 800)}`
  );
  // Custom `referrer` and PostHog `$referrer` / session-entry fields must be origin+path only.
  assert.doesNotMatch(joined, /token=secret/);
  assert.match(joined, /https:\/\/publisher\.example\/article-page"/);
});
