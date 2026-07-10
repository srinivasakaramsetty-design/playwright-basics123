// A locator is used to find and interact with elements on a web page like:

import { test, expect } from '@playwright/test';

test('Locators in Playwright', async ({ page }) => {
    // Open Application
    await page.goto('https://www.demoblaze.com/');

    // Click on Login button
    await page.locator('#login2').click();

    // Fill in the username and password fields
    //await page.locator('#loginusername').fill('Srinivas123467');
    // await page.locator('#loginpassword').fill('Test@1235');

    // Finds input linked with label “Username”

    //await page.getByLabel('Username').fill('Srinivas123467');
    // await page.getByLabel('Password').fill('Test@1235');

    // CSS Selector (ID-based locator)

     // I use ID locator when element has unique stable ID”
     // Directly finds input field using ID attribute

    //page.locator('#username').fill('testuser');
    //page.locator('#password').fill('testpass');

 // Username - CSS ID locator
    await page.locator('#loginusername').fill('Srinivas123467');
    // Password - CSS ID locator
    await page.locator('#loginpassword').fill('Test@1235');

   await page.getByRole('button', { name: 'Log in' }).click();

});

