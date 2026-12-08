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
    trace: 'on-first-retry',
  },
  outputDir: 'test-results',
});
