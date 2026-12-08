import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { test, expect } from '@playwright/test';

const APP_ORIGIN = process.env.EMBED_APP_ORIGIN ?? 'http://127.0.0.1:3000';
const HOST_PORT = Number(process.env.EMBED_HOST_PORT ?? '4173');
const HOST_ORIGIN = process.env.EMBED_HOST_ORIGIN ?? `http://127.0.0.1:${HOST_PORT}`;
const ARTIFACTS_DIR = '/opt/cursor/artifacts';

function startHostServer(embedSrc: string, creditHref: string) {
  const template = fs.readFileSync(path.join(__dirname, 'fixtures/embed-host.html'), 'utf8');
  const html = template.replaceAll('__EMBED_SRC__', embedSrc).replaceAll('__CREDIT_HREF__', creditHref);

  const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }
    res.writeHead(404);
    res.end('not found');
  });

  return new Promise<http.Server>((resolve, reject) => {
    server.listen(HOST_PORT, '127.0.0.1', () => resolve(server));
    server.on('error', reject);
  });
}

test.describe('cross-origin calculator embed', () => {
  let host: http.Server;
  const posthogBodies: string[] = [];

  test.beforeAll(async () => {
    const embedSrc = `${APP_ORIGIN}/embed/tdee?lang=vi&ref=embed`;
    const creditHref = `${APP_ORIGIN}/tinh-tdee`;
    host = await startHostServer(embedSrc, creditHref);
  });

  test.afterAll(async () => {
    await new Promise<void>((resolve, reject) => host.close((error) => (error ? reject(error) : resolve())));
  });

  test('iframe renders, calculator computes, credit link stays outside iframe', async ({ page }) => {
    await page.route('**/e/**', async (route) => {
      posthogBodies.push(route.request().postData() ?? '');
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":1}' });
    });
    await page.route('**/batch/**', async (route) => {
      posthogBodies.push(route.request().postData() ?? '');
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":1}' });
    });
    await page.route('**/i/v0/e/**', async (route) => {
      posthogBodies.push(route.request().postData() ?? '');
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":1}' });
    });

    await page.goto(HOST_ORIGIN, { waitUntil: 'networkidle' });

    const iframe = page.locator('#nutree-embed');
    await expect(iframe).toBeVisible();

    const credit = page.locator('#nutree-credit-link');
    await expect(credit).toBeVisible();
    await expect(credit).toHaveAttribute('href', `${APP_ORIGIN}/tinh-tdee`);
    const rel = await credit.getAttribute('rel');
    assert.ok(!rel || !/nofollow|sponsored|ugc/i.test(rel));

    // Credit must be a sibling outside the iframe, not inside its document.
    const creditInsideIframe = await iframe.evaluate((node) => {
      const frame = node as HTMLIFrameElement;
      try {
        return Boolean(frame.contentDocument?.getElementById('nutree-credit-link'));
      } catch {
        return false;
      }
    });
    assert.equal(creditInsideIframe, false);

    const frame = page.frameLocator('#nutree-embed');
    await expect(frame.locator('form')).toBeVisible();

    // Change weight so the live result updates (defaults already show a worked example).
    const weight = frame.locator('input[name="weight"]');
    await weight.fill('70');
    await expect(frame.locator('[aria-live="polite"]')).toBeVisible();
    await expect(frame.locator('[aria-live="polite"] .font-display').first()).toBeVisible();

    fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
    const screenshotPath = path.join(ARTIFACTS_DIR, 'embed-iframe-cross-origin.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    assert.ok(fs.existsSync(screenshotPath));
  });
});
