import { test } from '@playwright/test';
import { CurrencyPage } from '../../pages/CurrencyPage';

test('switch currency between INR and USD', async ({ page }) => {
  const currencyPage = new CurrencyPage(page);

  await currencyPage.goto();
  await currencyPage.isLoaded();
  await currencyPage.selectCurrency('INR');
  await currencyPage.verifyCurrency('INR');
  await currencyPage.selectCurrency('USD');
  await currencyPage.verifyCurrency('USD');
});
