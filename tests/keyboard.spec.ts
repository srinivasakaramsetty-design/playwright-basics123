import { test, expect } from '@playwright/test';

test('Keyboard Actions', async ({ page }) => 
{
     await page.goto('https://www.google.com/');

     await page.locator('textarea[name="q"]').fill('selenium');

     await page.waitForTimeout(2000);

      // Down Arrow twice
     await page.keyboard.press('ArrowDown');

     await page.waitForTimeout(2000);

     await page.keyboard.press('ArrowDown');

     await page.waitForTimeout(2000);


     await page.keyboard.press('Enter');

      await page.waitForTimeout(3000);


});
