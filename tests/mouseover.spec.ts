import { test, expect } from '@playwright/test';

test('Amazon Mouse Hover', async ({ page }) => {

    await page.goto('https://www.amazon.in');

    // Hover over "Hello, sign in"
    await page.locator('#nav-link-accountList').hover();

    // Click the Sign in button
    await page.locator('.nav-action-signin-button').click();

    // Verify Sign In page
    await expect(page).toHaveURL(/signin/);
});
