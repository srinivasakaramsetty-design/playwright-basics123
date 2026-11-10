# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: response.spec.ts >> GET the first booking and validate its response
- Location: tests\response.spec.ts:3:1

# Error details

```
SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('GET the first booking and validate its response', async ({ request }) =>
  4  |      {
  5  |     const baseUrl = 'https://restful-booker.herokuapp.com/';
  6  |     const listResponse = await request.get(`${baseUrl}/booking/1`);
  7  |     console.log('GET /booking/1 status code:', listResponse.status());
  8  | 
> 9  |     const bookings = await listResponse.json();
     |                      ^ SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
  10 |     console.log('GET /booking/1 response body:', bookings);
  11 |     expect(bookings.length).toBeGreaterThan(0);
  12 | });
```