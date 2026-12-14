import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests', timeout: 45000, expect: { timeout: 10000 },
  fullyParallel: true, workers: 2, retries: 0,
  reporter: [['list'], ['allure-playwright', { resultsDir: 'allure-results' }]],
  use: { baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    testIdAttribute: 'data-test', screenshot: 'only-on-failure',
    trace: 'retain-on-failure', video: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
});
