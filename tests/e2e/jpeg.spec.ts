import { test, expect } from '@playwright/test';
import path from 'path';

test('JPEG screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Save as JPEG
    await page.screenshot({
        path: 'screenshots/page.jpg',
        type: 'jpeg',
        quality: 80, // 0-100
    });
   
    await expect(page).toHaveTitle(/Playwright/);
});
