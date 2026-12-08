# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\currencywithFixtures.spec.ts >> Kapruka Currency Dropdown >> Switch from USD to INR
- Location: tests\e2e\currencywithFixtures.spec.ts:4:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('combobox', { name: 'Select Currency' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('combobox', { name: 'Select Currency' })

```

```yaml
- main:
  - heading "www.kapruka.com" [level=1]
  - heading "Performing security verification" [level=2]
  - paragraph: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
- contentinfo:
  - text: "Ray ID:"
  - code: a66b10a98e5ddb0a
  - text: Performance and Security by
  - link "Cloudflare, opens in a new tab":
    - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
    - text: Cloudflare
  - link "Privacy, opens in a new tab":
    - /url: https://www.cloudflare.com/privacypolicy/
    - text: Privacy
```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | import { BasePage_SOLID } from './BasePage_SOLID';
  3  | 
  4  | export class CurrencyPage extends BasePage_SOLID {
  5  |     readonly currencyDropdown: Locator;
  6  | 
  7  |     constructor(page: Page) {
  8  |         super(page);
  9  |         this.currencyDropdown = page.getByRole('combobox', { name: 'Select Currency' });
  10 |     }
  11 | 
  12 |     async goto(): Promise<void> {
  13 |         await this.navigate('/');
  14 |     }
  15 | 
  16 |     async isLoaded(): Promise<void> {
> 17 |         await expect(this.currencyDropdown).toBeVisible();
     |                                             ^ Error: expect(locator).toBeVisible() failed
  18 |     }
  19 | 
  20 |     async selectCurrency(currency: 'INR' | 'USD'): Promise<void> {
  21 |         await this.currencyDropdown.selectOption({ label: currency });
  22 |     }
  23 | 
  24 |     async verifyCurrency(expected: string): Promise<void> {
  25 |         await expect(this.currencyDropdown).toHaveValue(expected);
  26 |     }
  27 | }
```