# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\PaginationWithUtility.spec.ts >> Load all Mobile Products
- Location: tests\e2e\PaginationWithUtility.spec.ts:4:5

# Error details

```
TypeError: Invalid URL
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test'; // Imports Playwright types and assertions used by this page object.
  2  | import { config } from '../config/environment'; // Uses the shared environment-specific base URL.
  3  | import { PaginationUtil } from '../utils/PaginationUtil'; // Reuses the common load-more behavior.
  4  | import { BasePage_SOLID } from './BasePage_SOLID'; // Inherits shared page functionality and the loaded-state contract.
  5  | 
  6  | // Encapsulates navigation and product-list interactions for the mobile category page.
  7  | export class MobileProductsPage extends BasePage_SOLID {
  8  |   private readonly products: Locator; // Locates product titles so the page can detect loaded results.
  9  |   private readonly loadMoreButton: Locator; // Locates the control that requests the next product batch.
  10 | 
  11 |   constructor(page: Page) {
  12 |     super(page); // Injects the Playwright page through the shared base page.
  13 |     this.products = page.locator('.catalogueV2heading'); 
  14 |     this.loadMoreButton = page.locator('#viewMoreButton'); // The "See More Products" control is an anchor, not a button.// Uses the product-title selector shared by existing listing tests.
  15 |     //this.loadMoreButton = page.getByRole('button', { name: 'See More Products', exact: true }); // Finds the accessible load-more button.
  16 |   }
  17 | 
  18 |   async goto(): Promise<void> {
> 19 |     const mobileListingUrl = new URL( // Resolves the category path against the configured environment URL.
     |                              ^ TypeError: Invalid URL
  20 |       '/srilanka_online_search.jsp?d=mobile#mobile',
  21 |       config.baseUrl,
  22 |     );
  23 |     await this.navigate(mobileListingUrl.toString()); // Navigates using the base page's shared navigation method.
  24 |   }
  25 | 
  26 |   async isLoaded(): Promise<void> {
  27 |     await expect(this.products.first()).toBeVisible(); // Waits for at least one product title before interacting with pagination.
  28 |   }
  29 | 
  30 |   async loadAllProducts(): Promise<void> {
  31 |     await PaginationUtil.clickUntilAllProductsLoaded(this.loadMoreButton, this.products); // Delegates repeated loading to the shared pagination utility.
  32 |   }
  33 | 
  34 |   async getProductCount(): Promise<number> {
  35 |     return this.products.count(); // Returns the number of product titles currently in the listing.
  36 |   }
  37 | }
  38 | 
```