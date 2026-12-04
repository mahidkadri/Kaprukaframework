# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\combomultigiftsusingfixture.spec.ts >> Combo Gifts Page >> should list all products with name and price
- Location: tests\e2e\combomultigiftsusingfixture.spec.ts:19:9

# Error details

```
Test timeout of 30000ms exceeded while setting up "comboPage".
```

```
TimeoutError: locator.waitFor: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('.catalogueV2heading').first() to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - generic [ref=e3]:
      - heading "www.kapruka.com" [level=1] [ref=e5]
      - heading "Performing security verification" [level=2] [ref=e6]
      - paragraph [ref=e7]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
      - alert [ref=e12]:
        - generic [ref=e13]:
          - heading "Why is this verification taking longer?" [level=2] [ref=e14]
          - paragraph [ref=e15]: This verification can take longer due to an older computer or a slow internet connection.
          - paragraph [ref=e16]: "What to do next:"
          - list [ref=e17]:
            - listitem [ref=e18]: Wait briefly. Refreshing the page will restart the security verification and may take longer.
            - listitem [ref=e19]:
              - text: If the verification still does not complete,
              - generic [ref=e20] [cursor=pointer]: refresh this page
              - text: .
            - listitem [ref=e21]:
              - text: If you are still stuck on this page after a page refresh, refer to Cloudflare’s
              - generic [ref=e22] [cursor=pointer]: troubleshooting documentation
              - text: for more help.
  - contentinfo [ref=e23]:
    - generic [ref=e25]:
      - generic [ref=e27]:
        - text: "Ray ID:"
        - code [ref=e28]: a5ecb9697dbad2ee
      - generic [ref=e29]:
        - generic [ref=e30]:
          - text: Performance and Security by
          - link "Cloudflare, opens in a new tab" [ref=e31] [cursor=pointer]:
            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
            - text: Cloudflare
        - link "Privacy, opens in a new tab" [ref=e33] [cursor=pointer]:
          - /url: https://www.cloudflare.com/privacypolicy/
          - text: Privacy
```

# Test source

```ts
  1  | import {Page, Locator} from '@playwright/test';
  2  | 
  3  | import { BasePage_SOLID } from './BasePage_SOLID';
  4  | 
  5  | export interface ProductInfo
  6  | {
  7  |   name: string;
  8  |   price: string;
  9  | }
  10 | 
  11 | export class ComboGiftsPage extends BasePage_SOLID
  12 | {
  13 |   //readonly page: Page;
  14 |   readonly productNames: Locator;
  15 | 
  16 | constructor(page: Page)
  17 | {
  18 |   super(page);
  19 |   //this.page = page;
  20 |   this.productNames = page.locator('.catalogueV2heading');
  21 | 
  22 | }
  23 | 
  24 | async goto()
  25 | {
  26 |   await this.page.goto('https://www.kapruka.com/online/combogifts');
  27 |   //await this.page.goto('/online/combogifts');
  28 | }
  29 | 
  30 | async isLoaded(): Promise<void>
  31 | {
> 32 |   await this.productNames.first().waitFor({state: 'visible',timeout: 20000});
     |                                   ^ TimeoutError: locator.waitFor: Timeout 20000ms exceeded.
  33 | }
  34 | 
  35 | //getFirstProductName
  36 | async getFirstProductName(): Promise<string>
  37 | {
  38 |   const nameLocator = this.productNames.first();
  39 |   await nameLocator.waitFor({ state: 'visible', timeout: 20000});
  40 |   const name = await nameLocator.textContent(); //textContent() -> read the actual text written inside the element
  41 |   return name?.trim() ||'';
  42 | 
  43 | }
  44 | //card - productName - productPrice (sibling)//1000, 1-1
  45 | 
  46 | async getFirstProductPrice(): Promise<string>
  47 | {
  48 |   const card = this.productNames.first().locator('xpath=ancestor::div[contains(@class, "catalogueV2textBlock")]');
  49 |   const priceLocator = card.locator('.lTitlePrice').first();
  50 |   await priceLocator.waitFor({state: 'visible', timeout: 20000});
  51 |   const price = await priceLocator.textContent();
  52 |   return price?.trim() || '';
  53 | }
  54 | //listAllProducts
  55 | async listAllProducts(): Promise<ProductInfo[]>
  56 | {
  57 |   //this function will return a Product info- an array(list) of ProductInfo object
  58 | 
  59 |   await this.isLoaded();
  60 | 
  61 |   const count = await this.productNames.count();
  62 |   const results: ProductInfo[] = [];
  63 | 
  64 |   for(let i = 0; i< count; i++)
  65 |   {
  66 |     const nameLocator = this.productNames.nth(i); //i=0, first this.productNames, i=1, 2nd product
  67 |     const name = (await nameLocator.textContent())?.trim() || '';
  68 |     const card = nameLocator.locator('xpath=ancestor::div[contains(@class, "catalogueV2textBlock")]');
  69 |     const priceLocator = card.locator('.lTitlePrice').first();
  70 | 
  71 |     let price = '';
  72 |     if(await priceLocator.count() > 0)
  73 |     {
  74 |       price = (await priceLocator.textContent())?.trim() || '';
  75 |       
  76 |     }
  77 |     results.push({name, price});
  78 |   }
  79 |   return results;
  80 | 
  81 |     }
  82 | 
  83 |   }
```