import { test, expect } from '@playwright/test';

import { loginpage } from '../pages/loginpage';

import { ExcelUtil } from '../utils/ExcelUtil';

test('Login Test using Excel Data', async ({ page }) => {

    const loginPage = new loginpage(page);

    const users: any = ExcelUtil.getData('Sheet1');

    const user = users[0];

    await loginPage.navigate();

    await loginPage.login(
        user.username,
        user.password
    );

    await expect(page).toHaveURL(/inventory/);
});