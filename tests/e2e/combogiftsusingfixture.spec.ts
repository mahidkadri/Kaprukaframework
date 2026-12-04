import { test, expect } from '@playwright/test';
import { ComboGiftsPage } from '../../pages/ComboGiftsPage';

test.describe('Combo Gifts Page', () => {
  let comboPage: ComboGiftsPage;

  test.beforeEach(async ({ page }) => {
    comboPage = new ComboGiftsPage(page);
    await comboPage.goto();
    await comboPage.isLoaded();
  });

  test('should get the first product name', async () => {
    const name = await comboPage.getFirstProductName();

    console.log('First product name:', name);
    expect(name).toBeTruthy();
  });

  test('should get the first product price in USD format', async () => {
    const price = await comboPage.getFirstProductPrice();

    console.log('First product price:', price);
    expect(price).toBeTruthy();
    expect(price).toMatch(/^US\$/);
  });
});