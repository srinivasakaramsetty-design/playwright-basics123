import { test, expect } from '@playwright/test';

test('Handle Confirmation Alert', async ({ page }) => {

    await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async dialog => {

        console.log('Type:', dialog.type());
        console.log('Message:', dialog.message());

        // Click OK
        await dialog.accept();
    });

    await page.locator('#confirmButton').click();

    await expect(page.locator('#confirmResult'))
        .toHaveText('You selected Ok');
});