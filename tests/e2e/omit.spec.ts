import { test, expect } from '@playwright/test';

test('screenshot omit background', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Transparent background (PNG only)
    await page.screenshot({
        path: 'screenshots/transparent.png',
        omitBackground: true,
    });
   
    await expect(page).toHaveTitle(/Playwright/);
});