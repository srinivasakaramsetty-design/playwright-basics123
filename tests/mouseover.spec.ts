import { test, expect } from '@playwright/test';

test('Amazon Mouse Hover', async ({ page }) => {

    await page.goto('https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_7hz2t19t5c_e&adgrpid=155259815513&hvpone=&hvptwo=&hvadid=815461303151&hvpos=&hvnetw=g&hvrand=16616974151762638468&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9062141&hvtargid=kwd-10573980&hydadcr=14453_2462831&gad_source=1');

    // Hover over "Hello, sign in"
    await page.locator('#nav-link-accountList').hover();

    // Click the Sign in button
    await page.locator('.nav-action-signin-button').click();

    // Verify Sign In page
    await expect(page).toHaveURL(/signin/);
});
