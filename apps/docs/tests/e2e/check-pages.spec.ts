// Playwright test script to check all docs pages for console errors
// Run with: playwright test tests/e2e/check-pages.spec.ts --config=playwright.config.ts

import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';

const routes = [
  { path: '/home', name: 'Home' },
  { path: '/components/introduction', name: 'IntroComponent' },
  { path: '/components/button-expand', name: 'ButtonExpandComponent' },
  { path: '/components/card-alert', name: 'CardAlertComponent' },
  { path: '/components/card-expand-options', name: 'CardExpandOptions' },
  { path: '/components/card-code', name: 'CardCode' },
  { path: '/components/list', name: 'ListComponent' },
  { path: '/components/action-split-button', name: 'ActionSplitButtonComponent' },
];

test.describe('Docs pages - console error check', () => {
  for (const route of routes) {
    test(`${route.name} (${route.path}) - no console errors`, async ({ page }) => {
      const consoleErrors: Array<{ type: string; text: string }> = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push({ type: msg.type(), text: msg.text() });
        }
      });

      page.on('pageerror', (error) => {
        consoleErrors.push({ type: 'pageerror', text: error.message });
      });

      await page.goto(`${BASE_URL}${route.path}`, {
        waitUntil: 'networkidle',
        timeout: 30000,
      });

      await page.waitForSelector('ion-app', { state: 'attached', timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(2000);

      const relevantErrors = consoleErrors.filter(
        (err) =>
          !err.text.toLowerCase().includes('favicon') &&
          !err.text.toLowerCase().includes('sourcemap') &&
          !err.text.toLowerCase().includes('source map') &&
          !err.text.toLowerCase().includes('devtools') &&
          !err.text.toLowerCase().includes('failed to load resource')
      );

      if (relevantErrors.length > 0) {
        console.log(`\n=== Errors on ${route.name} (${route.path}) ===`);
        for (const err of relevantErrors) {
          console.log(`  [${err.type}] ${err.text}`);
        }
      }

      expect(relevantErrors, `Console errors found on ${route.name}`).toHaveLength(0);
    });
  }
});
