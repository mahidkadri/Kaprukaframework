import { test } from '@playwright/test';

//capture full page screenshot
test('full page screenshot', async ({page}) =>
{
    await page.goto('https://www.kapruka.com/');

    //capture screenshot
   await page.screenshot({path:'screenshots/fullpage.png', fullPage: true})
});