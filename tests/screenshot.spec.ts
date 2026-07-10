import { test } from '@playwright/test';

test('Screenshot After Login', async ({ page }) => {

    await page.goto("https://demoblaze.com");

    await page.click("#login2");

    await page.fill("#loginusername", "admin");
    await page.fill("#loginpassword", "admin");

    await page.screenshot
    ({
        path: "tests/loginpage.png"
    });

});