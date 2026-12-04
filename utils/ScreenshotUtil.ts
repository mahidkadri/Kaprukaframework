import { Page } from '@playwright/test'; // Provides the Playwright page type used to capture screenshots.

// Centralizes screenshot capture so tests use a consistent filename and format.
export class ScreenshotUtil {
  // Saves a full-page screenshot with a timestamp to avoid overwriting earlier captures.
  static async takeScreenshot(
    page: Page,
    screenshotName: string,
  ): Promise<void> {
    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, '-'); // Makes the timestamp safe to use in a filename.
//2026-11-16T07:30:45.123
//2026-11-16T07-30-45-123Z

    await page.screenshot({
      path: `screenshots/${screenshotName}_${timestamp}.png`,
      fullPage: true, // Includes page content beyond the visible viewport.
    });
  }
}
//static method belongs to class itself rather than an object(instance) of the classs
//you cn call the mthod directly without creatiing an object
// const screenshot = new ScreenshotUtil();
// await screenshot.takeScreenshot(page);
