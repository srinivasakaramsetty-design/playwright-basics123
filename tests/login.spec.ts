import { readLoginConfig } from '../utils/configReader';
import { log } from '../utils/logger';
import { expect, test } from './fixtures';

test('should login successfully', async ({ loggedInPage }) => {

    log('Login test execution started');

    const { username } = await readLoginConfig();
    log('Expected username retrieved');

    const displayedUser = loggedInPage.locator('#nameofuser');
    await expect(displayedUser).toContainText(username, { timeout: 25_000 });

    log('Username verification passed');
});