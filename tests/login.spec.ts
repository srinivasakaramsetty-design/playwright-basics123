import { test, expect } from './fixtures/fixture';

test('TC01 - Verify practice form page launch', async ({ practiceFormPage }) => {
    await expect(practiceFormPage.locator('#firstName')).toBeVisible();
    await expect(practiceFormPage.locator('#lastName')).toBeVisible();
    await expect(practiceFormPage.locator('#userEmail')).toBeVisible();
});
