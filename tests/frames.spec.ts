import { test, expect } from '@playwright/test';

test('Handle Frames', async ({ page }) => {

    await page.goto('https://demoqa.com/frames');

    // sing frameLocator() (Recommended) : intract with frame elements without switching to the frame   

    const frame = page.frameLocator('#frame1');

    // Get text from h1 inside the frame
    // const text = await frame.locator('#sampleHeading').textContent();

    const text = await frame.locator('#sampleHeading').innerText();

    console.log(text);

     await expect(frame.locator('#sampleHeading'))
        .toHaveText('This is a sample page');
});