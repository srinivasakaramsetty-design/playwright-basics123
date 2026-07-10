import { test, expect } from '@playwright/test';

test('Drag and Drop', async ({ page }) => {

    await page.goto('https://jqueryui.com/droppable/');

    const frame = page.frameLocator('.demo-frame');

    const source = frame.locator('#draggable');
    const target = frame.locator('#droppable');

    await source.dragTo(target);

    const targetText = await target.textContent();
    console.log('Target Text:', targetText);
    await expect(target).toContainText('Dropped!');
});