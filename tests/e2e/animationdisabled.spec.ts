import {test,expect} from '@playwright/test'



test('screenshot animations disabled', async ({ page }) => {
    await page.goto('https://playwright.dev');
   
    // Disable animations for consistent screenshots
    await page.screenshot({
        path: 'screenshots/no-animations.png',
        animations: 'disabled',
    });
   
    await expect(page).toHaveTitle(/Playwright/);
});