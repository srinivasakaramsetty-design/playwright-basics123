import { test, expect } from '@playwright/test';

test('Headers Example', async ({ request }) => 
    {

    const response = await request.get
    (
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            headers:
             {
                'Accept': 'application/json',
                'User-Agent': 'Playwright'
            }
        }
    );

    expect(response.status()).toBe(200);

    console.log(response.headers());
});