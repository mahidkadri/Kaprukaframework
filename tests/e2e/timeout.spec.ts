import { test, expect } from '@playwright/test';
test('screenshot with timeout', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Custom timeout
    await page.screenshot({
        path: 'screenshots/timeout.png',
        timeout: 30000,
    });
   
    await expect(page).toHaveTitle(/Playwright/);
});