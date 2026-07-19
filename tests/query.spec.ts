import { test, expect } from '@playwright/test';

test('Query Parameters', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/comments',
        {
            params: {
                postId: 1
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    console.log(body);

    console.log(body.length);
});