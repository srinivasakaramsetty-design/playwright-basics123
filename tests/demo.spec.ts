import { test, expect } from '@playwright/test';


test('OrangeHRM Login Test', async ({ page }) => {


    // Open Application
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/'
    );


    // Enter Username
    await page.locator(
        "//input[@name='username']"
    ).fill('Admin');


    // Enter Password
    await page.locator(
        "//input[@name='password']"
    ).fill('admin123');


    // Click Login
    await page.locator(
        "//button[@type='submit']"
    ).click();



    // Verify Dashboard URL
    await expect(page)
        .toHaveURL(/dashboard/);



    // Verify Dashboard Text
    await expect(
        page.locator("//h6[text()='Dashboard']")
    )
    .toHaveText('Dashboard');



});