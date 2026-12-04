import { expect, test } from '@playwright/test';
import { ComboGiftsPage } from '../../pages/ComboGiftsPage';

test('read the first combo gift product name and price', async ({ page }) => {
  const comboGiftsPage = new ComboGiftsPage(page);

  await comboGiftsPage.goto();
  await comboGiftsPage.isLoaded();

  const productName = await comboGiftsPage.getFirstProductName();
  const productPrice = await comboGiftsPage.getFirstProductPrice();

  expect(productName).toBeTruthy();
  expect(productPrice).toBeTruthy();
});
