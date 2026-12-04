import { test, expect } from '@playwright/test';
import path from 'path';

// Solution 3: Screenshot as Buffer
test('screenshot as buffer', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Get screenshot as buffer
    const buffer = await page.screenshot();
   
    expect(buffer).toBeInstanceOf(Buffer);
    expect(buffer.length).toBeGreaterThan(0);
});
