import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
   private page: Page;

  constructor(page: Page) {
    this.page = page;
  
  }

  async expectLoaded() {
        
    await expect (this.page!).toHaveURL(/dashboard/i);
  }
}

