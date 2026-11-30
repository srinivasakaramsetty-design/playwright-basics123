
import { test as base, expect, type Page } from '@playwright/test';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { log } from '../../utils/logger';

type Fixtures = {
    practiceFormPage: Page;
};

export const test = base.extend<Fixtures>({
    practiceFormPage: async ({ page }, use) => {
        const baseUrl = process.env.BASE_URL ||
            'https://demoqa.com/automation-practice-form';

        log(`Application launch started: ${baseUrl}`);

        await page.goto(baseUrl);
        await expect(page.locator('#firstName')).toBeVisible();

        log('Application launched successfully');

        await use(page);
    },
});

// Automatic screenshot on failure
test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === testInfo.expectedStatus) return;

    log(`Test failed: ${testInfo.title}`);

    if (page.isClosed()) {
        log('Screenshot skipped: page is closed');
        return;
    }

    const dir = path.resolve('screenshots');
    const title = testInfo.title.replace(/[^a-zA-Z0-9_-]/g, '_');
    const file = path.join(dir, `${title}-${testInfo.retry}.png`);

    try {
        fs.mkdirSync(dir, { recursive: true });
        await page.screenshot({ path: file, fullPage: true });
        log(`Failure screenshot saved: ${file}`);
    } catch (error) {
        log(`Screenshot failed: ${String(error)}`);
    }
});

export { expect };
