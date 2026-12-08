import { expect, Page, test } from '@playwright/test';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';

const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;

test.use({ storageState: { cookies: [], origins: [] } });

async function openLoginPage(page: Page): Promise<LoginPage_SOLID> {
    const loginPage = new LoginPage_SOLID(page);
    await loginPage.goto();
    await loginPage.isLoaded();
    return loginPage;
}

async function expectLoginRejected(page: Page, loginPage: LoginPage_SOLID): Promise<void> {
    await expect(page).toHaveURL(/accountLogin\.jsp/);
    await loginPage.isLoaded();
}

test.describe('Kapruka login scenarios', () => {
    test('valid user can log in', async ({ page }) => {
        if (!TEST_EMAIL || !TEST_PASSWORD) {
            test.skip(true, 'Set TEST_EMAIL and TEST_PASSWORD to run the valid-login scenario.');
            return;
        }

        const loginPage = await openLoginPage(page);
        await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
        await loginPage.verifyLoginSuccess();
    });

    test('unknown user credentials are rejected', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        await loginPage.login(`unknown-${Date.now()}@example.invalid`, 'WrongPassword123!');
        await expectLoginRejected(page, loginPage);
    });

    test('malformed email is rejected', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        await loginPage.login('not-an-email', 'AnyPassword123!');
        await expectLoginRejected(page, loginPage);
    });

    test('both fields empty are rejected', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        await loginPage.login('', '');
        await expectLoginRejected(page, loginPage);
    });

    test('email is required', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        await loginPage.login('', 'AnyPassword123!');
        await expectLoginRejected(page, loginPage);
    });

    test('password is required', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        await loginPage.login(`unknown-${Date.now()}@example.invalid`, '');
        await expectLoginRejected(page, loginPage);
    });

    test('whitespace-only credentials are rejected', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        await loginPage.login('   ', '   ');
        await expectLoginRejected(page, loginPage);
    });

    test('oversized credentials are rejected without logging in', async ({ page }) => {
        const loginPage = await openLoginPage(page);
        const longEmail = `${'a'.repeat(260)}@example.invalid`;
        const longPassword = 'p'.repeat(1024);

        await loginPage.login(longEmail, longPassword);
        await expectLoginRejected(page, loginPage);
    });
});
