import { test, expect } from '@playwright/test';

test('Login to Demoblaze', async ({ page }) => {

    // Open Application
    await page.goto('https://www.demoblaze.com/');

    // Login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('Srinivas123467');
    await page.locator('#loginpassword').fill('Test@1235');
    await page.locator("//button[text()='Log in']").click();

    // Verify Logged-in User
    await expect(page.locator('#nameofuser'))
        .toContainText('Srinivas123467');

    await page.locator("//a[text()='Samsung galaxy s6']").scrollIntoViewIfNeeded();

    // Verify Product Name
    const productName = await page.locator("//a[text()='Samsung galaxy s6']").innerText();
    console.log("Product Name: " + productName);
    expect(productName).toBe("Samsung galaxy s6");

    // Verify Product Price
    const productPrice = await page
        .locator("//a[text()='Samsung galaxy s6']/ancestor::div[@class='card h-100']//h5")
        .innerText();

    console.log("Product Price: " + productPrice);
    expect(productPrice).toBe("$360");
});