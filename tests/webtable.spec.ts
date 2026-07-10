// A Web Table is used to display data in rows and columns. Playwright can read, verify, count, and interact with table rows and cells.

import { test, expect } from '@playwright/test';

test('Web Table Handling in Playwright', async ({ page }) => {

    await page.goto('https://demoqa.com/webtables');

    // Count the number of rows in the table
    // const rows = page.locator("tbody tr").nth(1);

    // const lastRow = page.locator("tbody tr").last();

    const rows = page.locator("tbody tr");
    

    const rowCount = await rows.count();
    console.log(`Number of rows in the table: ${rowCount}`);

     for (let i = 0; i < rowCount; i++) {

        const cells = rows.nth(i).locator("td");
        const columnCount = await cells.count();

         let rowData = "";

        for (let j = 0; j < columnCount; j++) 
        {
          rowData += await cells.nth(j).textContent() + "    ";

        }

        console.log(rowData); // Move to the next line after each row
    }

   

    
});