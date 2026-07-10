import { test } from '@playwright/test';

test('Single File Upload', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.locator("#file-upload")
        .setInputFiles("F:/playwright/tests/images.jpg");

    await page.click("#file-submit");

});