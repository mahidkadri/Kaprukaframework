import { test } from '@playwright/test';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';
import kaprukaloginData from '../../test-Data/kaprukaloginData.json';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Kapruka data-driven login tests', () => {
    for (const [index, user] of kaprukaloginData.entries()) {
        test(`Login with user ${index + 1}`, async ({ page }) => {
            const loginPage = new LoginPage_SOLID(page);

            await loginPage.goto();
            await loginPage.isLoaded();
            await loginPage.login(user.username, user.password);
            await loginPage.verifyLoginSuccess();
        });
    }
});
