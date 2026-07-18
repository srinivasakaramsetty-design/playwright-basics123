import { test, expect } from '@playwright/test';

test.describe('Swag Labs Login', () => {

    test('Valid Login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory/);
    });

    test('Invalid Password', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('wrongpassword');
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Username and password do not match');
    });

    test('Empty Username', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Username is required');
    });

    test('Empty Password', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Password is required');
    });

    test('Locked Out User', async ({ page }) =>
    {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('locked_out_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Sorry, this user has been locked out.');
    });

});