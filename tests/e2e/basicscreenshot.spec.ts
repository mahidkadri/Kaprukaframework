import { test, expect } from '@playwright/test';
import path from 'path';

// Solution 1: Basic Screenshot
test('basic screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Capture screenshot
    await page.screenshot({ path: 'screenshots/basic.png' });
   
    await expect(page).toHaveTitle(/Playwright/);
});