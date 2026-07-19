import { test } from '@playwright/test';

test('Basic Authentication', async ({ playwright }) => {

    const apiContext = await playwright.request.newContext({

        baseURL: 'https://httpbin.org',

        httpCredentials: {

            username: 'user',

            password: 'passwd'

        }

    });

    const response = await apiContext.get('/basic-auth/user/passwd');

    console.log(response.status());

    console.log(await response.json());

});