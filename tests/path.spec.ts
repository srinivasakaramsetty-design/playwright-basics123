import { test, expect } from '@playwright/test';

test('Path Parameter', async ({ request }) => {

    const id = 5;

    const response = await request.get(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    expect(response.status()).toBe(200);

    console.log(await response.json());
});