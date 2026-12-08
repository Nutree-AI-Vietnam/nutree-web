import { defineConfig, devices } from '@playwright/test';

/**
 * Cross-origin embed verification. Expects:
 * - Next production server on EMBED_APP_ORIGIN (default http://127.0.0.1:3000)
 * - Publisher fixture server on EMBED_HOST_ORIGIN (default http://127.0.0.1:4173)
 */
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    ...devices['Desktop Chrome'],
    // Real Chrome UA (not HeadlessChrome) so posthog-js does not drop events as bots.
    // Production EmbedAnalytics keeps the default user-agent filter enabled.
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    trace: 'on-first-retry',
  },
  outputDir: 'test-results',
});
