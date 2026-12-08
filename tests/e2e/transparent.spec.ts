import { test } from '@playwright/test';

test('basic screenshot', async ({page}) =>
{
    await page.goto('https://playwright.dev/');

    //transparent / omit background (PNG only)
   await page.screenshot({
       path: 'screenshots/transparent.png',
       omitBackground: true,
   });
});