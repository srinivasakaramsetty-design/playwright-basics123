import { test, expect } from '@playwright/test';

test('Checkbox handling in Playwright', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/checkboxes');

     await page.waitForTimeout(4000); 

     const firstCheckbox = page.locator('input[type="checkbox"]').first();
      await page.waitForTimeout(4000); 
     await firstCheckbox.check();

    // Wait for 1 second to observe the selection
    const secondCheckbox = page.locator('input[type="checkbox"]').last();
     await page.waitForTimeout(4000); 
    await secondCheckbox.uncheck();
    await page.waitForTimeout(1000); // Wait for 1 second to observe the selection

     // Validation
    await expect(firstCheckbox).toBeChecked();
    await expect(secondCheckbox).not.toBeChecked();

});