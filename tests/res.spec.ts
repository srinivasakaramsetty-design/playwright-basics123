import { test } from '@playwright/test';

test('Response Headers', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    console.log(response.headers());

    console.log(response.headers()['content-type']);
});