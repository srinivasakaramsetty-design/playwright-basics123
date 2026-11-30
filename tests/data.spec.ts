import { log } from '../utils/logger';
import { expect, test } from './fixtures/fixture';

test('TC11 - Submit form and validate student data', async ({ practiceFormPage: page }) => {
    log('Entering student details');

    await page.locator('#firstName').fill('Srinivas');
    await page.locator('#lastName').fill('Tester');
    await page.locator('#userEmail').fill('tester@example.com');
    await page.locator('label[for="gender-radio-1"]').click();
    await page.locator('#userNumber').fill('9876543210');
    await page.locator('#dateOfBirthInput').fill('15 May 2000');
    await page.locator('label[for="hobbies-checkbox-1"]').click();
    await page.locator('#currentAddress').fill('Hyderabad, Telangana');
    log('Personal details entered');

    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).click();
    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).click();
    log('State and city selected');

    await page.locator('#submit').scrollIntoViewIfNeeded();
    log('Submitting student form');
    await page.locator('#submit').click();

    await expect(page.locator('#example-modal-sizes-title-lg'))
        .toHaveText('Thanks for submitting the form');
    log('Form submitted successfully');

    const data: Record<string, string> = {};

    for (const row of await page.locator('.table-responsive tbody tr').all()) {
        const cells = row.locator('td');
        data[(await cells.nth(0).innerText()).trim()] =
            (await cells.nth(1).innerText()).trim();
    }

    log(`Submitted Student Data: ${JSON.stringify(data)}`);

    expect(data).toMatchObject({
        'Student Name': 'Srinivas Tester',
        'Student Email': 'tester@example.com',
        Gender: 'Male',
        Mobile: '9876543210',
        'State and City': 'NCR Delhi',
    });

    expect(data['Date of Birth']).toContain('15 May');
    log('All student data validations passed');
});