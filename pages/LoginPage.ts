
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private Language: Locator;
  private usernameInput: Locator;
  private passwordInput: Locator;
  private signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.Language= page.locator('xpath=/html/body/app-root/app-login/div/div/div/div/div[2]/div[2]/span');
    this.usernameInput = page.locator('input[formcontrolname="userEmail"]');
    this.passwordInput = page.locator('input[formcontrolname="password"]');
    this.signInButton =page.getByRole('button', { name: "Login" });
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async ChangeLanguage(){
    await this.Language.click();
  }
  async fillCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

   async submit() {
    await this.signInButton.click();
  }

  async expectOnDashboard() {
    await expect(this.page).toHaveURL(/dashboard/i);
  }
}