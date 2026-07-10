import { test, expect } from '@playwright/test';

test('Select dropdown in DemoQA - Stable version', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');

    // =========================
    // 1. Old Select Dropdown
    // =========================
    await page.selectOption('#oldSelectMenu', 'Blue');

    const oldValue = await page.locator('#oldSelectMenu').inputValue();
    console.log('Old Dropdown Value:', oldValue);

    expect(oldValue).toBe('1');


});