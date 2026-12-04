# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\fileupload.spec.ts >> Upload a file
- Location: tests\e2e\fileupload.spec.ts:3:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('uploaded-files')
Expected: "sample.pdf"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('uploaded-files')

```

```yaml
- link "Skip to content":
  - /url: "#content"
- 'link "The Internet: home"':
  - /url: /
  - text: The Internet powered by Sauce Labs
- region "Messages"
- main:
  - heading "File Uploaded!" [level=3]
  - text: sample.pdf
- contentinfo:
  - text: Powered by
  - link "Elemental Selenium":
    - /url: https://elementalselenium.com/
  - text: and
  - link "Sauce Labs":
    - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Upload a file', async ({ page }) => {
  4  | 
  5  |     //Navigation to website
  6  |     await page.goto('https://the-internet.herokuapp.com/upload');
  7  | 
  8  |     //declaring a variable
  9  |     const uploadFile = page.locator('#file-upload');
  10 | 
  11 |     //Uploading a file
  12 |     await uploadFile.setInputFiles('test-data/sample.pdf');
  13 | 
  14 |     await page.locator('#file-submit').click();
  15 | 
> 16 |     await expect(page.locator('uploaded-files')).toHaveText('sample.pdf');
     |                                                  ^ Error: expect(locator).toHaveText(expected) failed
  17 | 
  18 | });
```