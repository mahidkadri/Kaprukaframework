// fixtures/pageFixtures.ts
import { test as base } from '@playwright/test';
import { CurrencyPage } from '../../pages/CurrencyPage';
import { ComboGiftsPage } from '../../pages/combomultigiftspage';
import { TablePage } from '../../pages/TablePage';

type PageFixtures = {
    currencyPage: CurrencyPage;
    comboPage: ComboGiftsPage;
    tablePage: TablePage;
};

export const test = base.extend<PageFixtures>({

    // ---- currencyPage fixture ----
    currencyPage: async ({ page }, use) => {
        const currencyPage = new CurrencyPage(page);
        await currencyPage.goto();
        await currencyPage.isLoaded();
        await use(currencyPage);
        // teardown here if needed
    },

    comboPage: async ({ page }, use) => {
        const comboPage = new ComboGiftsPage(page);
        await comboPage.goto();
        await comboPage.isLoaded();
        await use(comboPage);
    },

    // ---- tablePage fixture ----
    tablePage: async ({ page }, use) => {
        const tablePage = new TablePage(page);
        await tablePage.goto();
        await tablePage.isLoaded();
        await use(tablePage);
        // teardown here if needed
    },
});

export { expect } from '@playwright/test';