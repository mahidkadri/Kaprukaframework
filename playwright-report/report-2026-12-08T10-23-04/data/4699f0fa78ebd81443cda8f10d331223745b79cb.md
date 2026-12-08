# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\combogiftmultiwithfixture.spec.ts >> Authenticated Combo Gifts Page >> the first product should match getFirstProductName and getFirstProductPrice
- Location: tests\e2e\combogiftmultiwithfixture.spec.ts:68:9

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "'https://www.kapruka.com',/shops/customerAccounts/accountLogin.jsp", waiting until "load"

```

# Test source

```ts
  1  | import {Page, Locator} from '@playwright/test';
  2  | // .ts - page classes
  3  | // .spec.ts - tests (web/mobile/api)
  4  | 
  5  | 
  6  | export abstract class BasePage_SOLID
  7  | {
  8  |     readonly page: Page;
  9  |     constructor(page: Page)
  10 |     {
  11 |         this.page = page;
  12 |     }
  13 |     async click(locator: Locator): Promise<void>
  14 |     {
  15 |         await locator.waitFor({state: 'visible'});
  16 |         await locator.click();
  17 |     }
  18 |      async fill(locator: Locator, value: string): Promise<void>
  19 |     {
  20 |         await locator.waitFor({state: 'visible'});
  21 |         await locator.fill(value);
  22 |     }
  23 |       async select(locator: Locator, value: string): Promise<void>
  24 |     {
  25 |         await locator.waitFor({state: 'visible'});
  26 |         await locator.selectOption(value);
  27 |     }
  28 |       async scrollToElement(locator: Locator): Promise<void>
  29 |     {
  30 |           await locator.scrollIntoViewIfNeeded();
  31 |       }
  32 |       async navigate(url: string): Promise<void>
  33 |       {
> 34 |           await this.page.goto(url, {waitUntil: 'load'});
     |                           ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  35 |     }
  36 |     abstract isLoaded(): Promise<void>;
  37 | 
  38 | }
  39 | //domcontentloaded - browser has finished the loading and you can fire all event
  40 | //images, font other resources loading in progress
  41 | 
  42 | //load -images, gif, animations - resources page's load process
  43 | //webpage - images - take 5 sec
  44 | 
  45 | //network idle
  46 | //no network connection for atleast 500 milliseconds
  47 | //waitUnitl: networkidle
  48 | 
```