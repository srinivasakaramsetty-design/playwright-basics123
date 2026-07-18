import { test, expect } from "@playwright/test";

test("Handle Multiple Alerts", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    // JS Alert
   page.once("dialog", async dialog => {
    await dialog.accept();
});

await page.waitForTimeout(5000);

await page.locator("text=Click for JS Alert").click();

await page.waitForTimeout(5000);

page.once("dialog", async dialog => {
    await dialog.dismiss();
});


await page.locator("text=Click for JS Confirm").click();

await page.waitForTimeout(5000);

const result = await page.locator("#result").innerText();

console.log(result);

expect(result).toBe("You clicked: Cancel");

});