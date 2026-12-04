import { test, expect } from '@playwright/test';

test('Upload a file', async ({ page }) => {

    //Navigation to website
    await page.goto('https://the-internet.herokuapp.com/upload');

    //declaring a variable
    const uploadFile = page.locator('#file-upload');

    //Uploading a file
    await uploadFile.setInputFiles('test-data/sample.pdf');

    await page.locator('#file-submit').click();
    

    await expect(page.locator('#uploaded-files')).toHaveText('sample.pdf');

});