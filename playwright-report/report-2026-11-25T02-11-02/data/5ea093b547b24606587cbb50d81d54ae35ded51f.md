# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\fileupload.spec.ts >> Upload a file
- Location: tests\e2e\fileupload.spec.ts:3:5

# Error details

```
Error: expect(page).toHaveText(expected) failed

Expected: "sample.pdf"
Error: Unexpected token "" while parsing css selector "". Did you mean to CSS.escape it?

Call log:
  - Expect "toHaveText" with timeout 5000ms

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to content" [ref=f1e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=f1e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=f1e5]
  - main [ref=f1e7]:
    - generic [ref=f1e8]:
      - heading "File Uploaded!" [level=3] [ref=f1e9]
      - generic [ref=f1e10]: sample.pdf
  - contentinfo [ref=f1e11]:
    - generic [ref=f1e13]:
      - text: Powered by
      - link "Elemental Selenium" [ref=f1e14] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=f1e15] [cursor=pointer]:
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
> 16 |     await expect(page.locator('')).toHaveText('sample.pdf');
     |                                    ^ Error: expect(page).toHaveText(expected) failed
  17 | 
  18 | });
```