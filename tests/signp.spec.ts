import { test, expect } from '@playwright/test';

test('Demoblaze Sign Up', async ({ page }) => {

    // Open the application
    await page.goto('https://www.demoblaze.com/');

    // Click on Sign up
    await page.locator('#signin2').click();

    // Enter username
    await page.locator('#sign-username').fill('Srinivas123467');

    await page.waitForTimeout(3000);

    // Enter password
    await page.locator('#sign-password').fill('Test@1235');

    await page.waitForTimeout(3000);

    // Handle the alert
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    // Click Sign up button
    await page.locator("//button[text()='Sign up']").click();

    // Wait for a few seconds to see the result
    await page.waitForTimeout(3000);

    console.log('Sign up process completed successfully.');

});