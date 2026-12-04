import { test, expect } from '@playwright/test';
//import path from 'path';
test('screenshot with clip', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Capture specific region
    await page.screenshot({
        path: 'screenshots/clipped.png',
        clip: {
            x: 0,
            y: 0,
            width: 800,
            height: 600,
        },
    });
   
    await expect(page).toHaveTitle(/Playwright/);
});