import { Given, When, Then } from '@cucumber/cucumber';

import { expect } from '@playwright/test';

import { loginpage } from '../pages/loginpage';

import { ExcelUtil } from '../utils/ExcelUtil';

let loginPage: loginpage;

Given('User launches SauceDemo application', async function () {

    loginPage = new loginpage(this.page);

    await loginPage.navigate();
});

When('User enters valid credentials', async function () {

    const users: any = ExcelUtil.getData('Sheet1');

    const user = users[0];

    await loginPage.login(
        user.username,
        user.password
    );
});

Then('User should navigate to inventory page', async function () {

    await expect(this.page).toHaveURL(/inventory/);
});