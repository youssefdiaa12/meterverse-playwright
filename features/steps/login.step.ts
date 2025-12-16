
import { Given, When, Then } from '@cucumber/cucumber';
import type { WorldType } from '../../support/world'
import { expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';


let login: LoginPage;
let dashboard: DashboardPage;


// Matches: Given I open the "chromium" browser
Given('I open the {string} browser', async function (this: WorldType, browserName: 'chromium' | 'firefox' | 'webkit') {
  await this.pw.open(browserName);
  login = new LoginPage(this.pw.page!)
  dashboard = new DashboardPage(this.pw.page!);
});


Given('I navigate to {string}', async function (this: WorldType, url: string) {
  await login.goto(url);
});

When('I enter username {string} and password {string}', async function (this: WorldType, user: string, pass: string) {

  login.ChangeLanguage();
  login.fillCredentials(user,pass)
});

When('I click the {string} button', async function (this: WorldType, buttonText: string) {
  await login.submit();
});

Then ('I should see text dashboard on the URL', async function name(this:WorldType) {
   
   await dashboard.expectLoaded();

});
