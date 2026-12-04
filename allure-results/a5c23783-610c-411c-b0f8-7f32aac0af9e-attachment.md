# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\kaprukamultiDatalogin.spec.ts >> Login with mahid_saiyed@gmail.com
- Location: tests\e2e\kaprukamultiDatalogin.spec.ts:6:9

# Error details

```
Error: expect(page).not.toHaveURL(expected) failed

Expected pattern: not /accountLogin/
Received string: "https://www.kapruka.com/shops/customerAccounts/accountLogin.jsp?error=loginError1&email=mahid_saiyed@gmail.com&origin=regular"
Timeout: 5000ms

Call log:
  - Expect "not toHaveURL" with timeout 5000ms
    13 × locator resolved to <html dir="ltr" lang="en">…</html>
       - unexpected value "https://www.kapruka.com/shops/customerAccounts/accountLogin.jsp?error=loginError1&email=mahid_saiyed@gmail.com&origin=regular"

```

```yaml
- link "logo area":
  - /url: https://www.kapruka.com
  - img "logo area"
- textbox "SEARCH PRODUCTS.."
- button "online search":
  - img "Search"
- combobox "Select Currency":
  - option "INR" [selected]
  - option "USD"
- combobox "Select language":
  - option "Lang"
  - option "සිං"
  - option "Eng" [selected]
- link:
  - /url: /shops/checkout/deliveryCartViewPage.jsp
  - img
- link "Check Order Status":
  - /url: https://www.kapruka.com/contactUs/orderStatus.jsp
  - img "status"
- link "Login to Your Account":
  - /url: https://www.kapruka.com/shops/customerAccounts/accountLogin.jsp
  - img
- list:
  - listitem: All Categories
  - listitem:
    - link "Ask Aloka, Kapruka's personal shopping assistant":
      - /url: https://www.kapruka.com/aloka/?src=menu
      - text: Ask Aloka NEW
  - listitem:
    - link "Same Day Rush delivery":
      - /url: https://www.kapruka.com/online/samedaydelivery
      - img "Same Day"
      - text: Rush delivery
  - listitem:
    - link "On Sale":
      - /url: https://www.kapruka.com/online/promotions
  - listitem:
    - link "Events":
      - /url: https://www.kapruka.com/shops/events_home.jsp
  - listitem:
    - link "Brands":
      - /url: https://www.kapruka.com/online_brands.jsp
  - listitem:
    - link "For You":
      - /url: https://www.kapruka.com/online/combogifts
- list:
  - listitem:
    - link "Home":
      - /url: https://www.kapruka.com
  - listitem:
    - link "/ Customer Account Login":
      - /url: "#"
- heading "Your Shopping Account" [level=1]
- text: Sorry, we did not find an account for that e-mail address.
- img
- heading "New Customers" [level=3]
- paragraph: If you create an account with us, you will get additional benefits such as order history, bonus cash and more.
- button "Create Account"
- heading "Kapruka Members" [level=3]
- paragraph: If you have a Kapruka account, then enter your e-mail and password here.
- textbox "Email address":
  - /placeholder: Enter email
- textbox "Password"
- button "Login"
- paragraph
- link "Forgot your password":
  - /url: https://www.kapruka.com/shops/customerAccounts/forgot_password.jsp
- text: "|"
- link "Account benefits":
  - /url: javascript:void(0);
- heading "Or Sign In With" [level=3]
- iframe
- img
- text: Signed in with Google
- contentinfo:
  - paragraph:
    - text: Kapruka.com -
    - link "Sri Lanka's":
      - /url: https://www.kapruka.com/contactUs/about.html
    - text: Largest Online Shop
  - navigation:
    - link "About Kapruka":
      - /url: https://www.kapruka.com/contactUs/about.html
    - text: "|"
    - link "Contact Us":
      - /url: https://www.kapruka.com/contactUs/onlineHelpForm.jsp
    - text: "|"
    - link "Order Tracking":
      - /url: https://www.kapruka.com/contactUs/orderStatus.jsp
```

# Test source

```ts
  1  |  import{Page, Locator, expect} from '@playwright/test';
  2  | import { BasePage_SOLID } from './BasePage_SOLID';
  3  | import {config} from '../config/environment';
  4  | 
  5  | 
  6  | export class LoginPage_SOLID extends BasePage_SOLID
  7  | //inheritance - parent properties and methods
  8  | //click, navigate, fill, page
  9  | {
  10 |     readonly emailInput: Locator;
  11 |     readonly passwordInput: Locator;
  12 |     readonly loginButton: Locator;
  13 | 
  14 |     constructor(page: Page)
  15 |     {
  16 |         super(page);// calling the constructor of my parent class
  17 |         //constructor(page: Page)
  18 |     //     this.page = page;
  19 |     // }
  20 |         this.emailInput = page.locator('input[name="email"]');
  21 |         this.passwordInput = page.locator('input[name="password"]');
  22 |         this.loginButton = page.locator('input[type="submit"]');
  23 |     }
  24 | 
  25 |     async goto(): Promise<void>
  26 |     {
  27 |         //await this.navigate('https://www.kapruka.com/shops/customerAccounts/accountLogin.jsp');
  28 |         await this.navigate(`${config.baseUrl}${config.loginPath}`);
  29 |     }
  30 |     async login(email:string, password: string): Promise<void>
  31 |     {
  32 |         await this.fill(this.emailInput, email);
  33 |         await this.fill(this.passwordInput, password);
  34 |         await this.click(this.loginButton);
  35 |     }
  36 | 
  37 |     async verifyLoginSuccess(): Promise<void>
  38 |     {
  39 |         const currentUrl = this.page.url();
> 40 |         await expect(this.page).not.toHaveURL(/accountLogin/);
     |                                     ^ Error: expect(page).not.toHaveURL(expected) failed
  41 |         // -> /..../
  42 |     }
  43 |     async isLoaded(): Promise<void> {
  44 |         await expect(this.emailInput).toBeVisible();
  45 |         await expect(this.passwordInput).toBeVisible();
  46 |         await expect(this.loginButton).toBeVisible();
  47 |     }
  48 | 
  49 | }
  50 | 
```