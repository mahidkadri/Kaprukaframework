// Solution 7: Screenshot with Scale
import { test, expect } from '@playwright/test';
test('screenshot with scale', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Scale screenshot
    await page.screenshot({
        path: 'screenshots/scaled.png',
        scale: 'css', // 'css' or 'device'
    });
   
    await expect(page).toHaveTitle(/Playwright/);
});