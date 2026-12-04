import { expect, test } from '@playwright/test'; // Imports Playwright's test runner and web assertions.
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID'; // Reuses the project's SOLID login page object.
import { ScreenshotUtil } from '../../utils/ScreenshotUtil'; // Reuses the shared screenshot helper from the project root.

test.use({ storageState: { cookies: [], origins: [] } }); // Ensures this test starts without the authenticated project's saved session.

test('Kapruka Login', async ({ page }) => { // Defines an isolated end-to-end login scenario.
  const testEmail = process.env.TEST_EMAIL; // Reads the test account email from the environment instead of embedding credentials.
  const testPassword = process.env.TEST_PASSWORD; // Reads the test account password from the environment.

  if (!testEmail || !testPassword) { // Checks required secrets before interacting with the site.
    throw new Error('Missing TEST_EMAIL or TEST_PASSWORD environment variable.'); // Reports the configuration issue explicitly.
  } // Ends credential validation.

  const loginPage = new LoginPage_SOLID(page); // Creates the page object that owns login-page interactions.
  await loginPage.goto(); // Navigates to the configured Kapruka login URL.
  await loginPage.isLoaded(); // Waits for the login controls to be visible before proceeding.
  await ScreenshotUtil.takeScreenshot(page, 'Login_before'); // Captures the initial page without exposing entered credentials.
  await loginPage.login(testEmail, testPassword); // Fills the credentials and submits the login form through the page object.
  await expect(page).not.toHaveURL(/accountLogin\.jsp/); // Waits for navigation away from the login page to verify login succeeded.
  await ScreenshotUtil.takeScreenshot(page, 'After_Login'); // Captures the resulting page only after the success assertion passes.
}); // Ends the login scenario.