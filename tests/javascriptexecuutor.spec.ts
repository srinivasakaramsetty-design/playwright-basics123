import { test } from '@playwright/test';

test('JavaScript Executor Example', async ({ page }) => {

    await page.goto("https://demoblaze.com");

    // Click Login button
    await page.evaluate(() => {
        const loginButton = document.querySelector("#login2") as HTMLElement;
        loginButton.click();
    });

    // Wait for login popup
    await page.waitForSelector("#loginusername");

    // Fill username & password and return values
    const data = await page.evaluate(() => {

        const username = document.querySelector("#loginusername") as HTMLInputElement;
        username.value = "admin";

        const password = document.querySelector("#loginpassword") as HTMLInputElement;
        password.value = "admin";

        return {
            username: username.value,
            password: password.value
        };
    });

    // Prints in VS Code terminal
    console.log("Username :", data.username);
    console.log("Password :", data.password);

    // Click Login button inside popup
    await page.evaluate(() => {
        const loginSubmitButton = document.querySelector("#logInModal .btn-primary") as HTMLElement;
        loginSubmitButton.click();
    });

});