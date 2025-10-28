// tests/example.spec.ts
import { test, expect } from '@playwright/test';

test('demo: attach screenshot to allure', async ({ page }, testInfo) => {
  await page.goto('https://example.com');

  // take screenshot (Buffer)
  const png = await page.screenshot({ fullPage: true });

  // attach to the test result (will be picked up by Allure)
  testInfo.attach('Homepage screenshot', {
    body: png,
    contentType: 'image/png',
  });

  await expect(page.locator('h1')).toContainText('Example Domain');
});
