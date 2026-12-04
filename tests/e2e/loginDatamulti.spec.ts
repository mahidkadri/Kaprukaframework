import { test } from '@playwright/test';
import loginData from '../../test-Data/loginData.json';
import { SauceDemoLoginPage } from '../../pages/SauceDemoLoginPage';

for (const user of loginData) {
    test(`Login with ${user.username}`, async ({ page }) => {
        const loginPage = new SauceDemoLoginPage(page);

        await loginPage.goto();
        await loginPage.isLoaded();
        await loginPage.login(user.username, user.password);
        await loginPage.verifyLoginSuccess();
    });
}
