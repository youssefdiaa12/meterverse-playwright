
// support/playwright.ts
import { chromium, firefox, webkit, Browser, Page } from '@playwright/test';

/**
 * We allow choosing which browser to launch per scenario:
 *   - 'chromium' (Chrome/Edge engine)
 *   - 'firefox'
 *   - 'webkit' (Safari engine)
 */
export type BrowserName = 'chromium' | 'firefox' | 'webkit';

/**
 * PW is a tiny wrapper around Playwright that:
 *  - launches a browser
 *  - creates a new context + page
 *  - provides a simple close() to tear everything down
 */
export class PW {
  browser?: Browser; // a Playwright Browser instance
  page?: Page;       // a Playwright Page (tab) tied to a fresh context


  async open(name: BrowserName = 'chromium', headed = false) {
    // Map names to the Playwright launchers
    const launchers = { chromium, firefox, webkit } as const;

    // Launch the requested browser.
    // headless=true means hidden; headless=false (headed) shows the UI.
    this.browser = await launchers[name].launch({ headless: headed });

    // Each scenario should have a fresh context (clean session, cookies, storage).
    const context = await this.browser.newContext({
      // You can preconfigure things here:
      // baseURL: 'https://meterverse.example',
      // viewport: { width: 1280, height: 800 },
      // locale: 'en-US',
      // storageState: { cookies: [], origins: [] },
    });

    // Create a single tab (Page) to drive in your steps.
    this.page = await context.newPage();
  }

  /**
   * Close page, context, and browser.
   * Cucumber's After hook will call this so each scenario cleans up.
   */
  async close() {
    // Close the context via the page's context (safe if page exists)
    await this.page?.context().close();
    // Then close the entire browser
    await this.browser?.close();
       // Clear references (optional hygiene)
    this.page = undefined;
    this.browser = undefined;
  }
}