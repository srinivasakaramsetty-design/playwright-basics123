import { test, expect } from '@playwright/test';

test('Handle New Tab and return to main page', async ({ page, context }) => {

    // Open application
    await page.goto('https://demoqa.com/browser-windows');

    // Capture new tab
    const newTabPromise = context.waitForEvent('page');

    // Click New Tab button
    await page.locator('#tabButton').click();

    // Get new tab reference
    const newTab = await newTabPromise;

    await newTab.waitForLoadState();

    // Verify text in new tab
    const text = await newTab.locator('#sampleHeading').textContent();

    console.log("New Tab Text:", text);

    await expect(newTab.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    // Close new tab
    await newTab.close();

    // Back to main page
    await expect(page).toHaveURL('https://demoqa.com/browser-windows');

    console.log("Returned to Main Page");

});