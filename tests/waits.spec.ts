import { test, expect } from '@playwright/test';

test('DemoBlaze Login and Product Validation', async ({ page }) => {

    // =========================
    // Locators (Clean approach)
    // =========================
    const loginLink = page.locator('#login2');
    const usernameInput = page.locator('#loginusername');
    const passwordInput = page.locator('#loginpassword');
    const loginButton = page.getByRole('button', { name: 'Log in' });
    const loggedUser = page.locator('#nameofuser');

    // Product locator (FIXED - stable)
    const product = page.locator('.card-title', {
        hasText: 'Samsung galaxy s6'
    });

    const productPrice = page.locator(
        "//a[text()='Samsung galaxy s6']/ancestor::div[@class='card h-100']//h5"
    );


    // =========================
    // Open Application
    // =========================
    await page.goto('https://www.demoblaze.com/');


    // =========================
    // Login Flow
    // =========================
    await expect(loginLink).toBeVisible();
    await loginLink.click();

    await expect(usernameInput).toBeVisible();
    await usernameInput.fill('Srinivas123467');

    await passwordInput.fill('Test@1235');

    await expect(loginButton).toBeEnabled();
    await loginButton.click();


    // =========================
    // Validation - Login
    // =========================
    await expect(loggedUser).toBeVisible();
    await expect(loggedUser).toContainText('Srinivas123467');


    // =========================
    // Product Validation
    // =========================
    await expect(product).toBeVisible();

    const productName = await product.innerText();

    console.log("Product Name:", productName);

    expect(productName).toBe('Samsung galaxy s6');


    // =========================
    // Product Price Validation
    // =========================
    await expect(productPrice).toBeVisible();

    const price = await productPrice.innerText();

    console.log("Product Price:", price);

    expect(price).toBe('$360');

});