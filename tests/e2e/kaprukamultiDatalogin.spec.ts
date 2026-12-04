import { test } from '@playwright/test';
import kaprukamultiDatalogin from '../../test-Data/kaprukaloginData.json';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';

for (const user of kaprukamultiDatalogin) {
    test(`Login with ${user.username}`, async ({ page }) => {
        const loginPage = new LoginPage_SOLID(page);

        await loginPage.goto();
        await loginPage.isLoaded();
        await loginPage.login(user.username, user.password);
        await loginPage.verifyLoginSuccess();
    });
}
