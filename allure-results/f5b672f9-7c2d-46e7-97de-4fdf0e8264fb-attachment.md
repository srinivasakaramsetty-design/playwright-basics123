# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: id.spec.ts >> POST GET PUT booking
- Location: tests\id.spec.ts:4:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 403
```

# Test source

```ts
  1  | 
  2  | import { expect, test } from '@playwright/test';
  3  | 
  4  | test('POST GET PUT booking', async ({ request }) => {
  5  | 
  6  |     const url = 'https://restful-booker.herokuapp.com';
  7  | 
  8  |     // 1. POST - Create booking
  9  |     const postResponse = await request.post(`${url}/booking`, {
  10 |         data: {
  11 |             firstname: 'Srinivas',
  12 |             lastname: 'QA',
  13 |             totalprice: 500,
  14 |             depositpaid: true,
  15 |             bookingdates: {
  16 |                 checkin: '2026-11-10',
  17 |                 checkout: '2026-11-12'
  18 |             }
  19 |         }
  20 |     });
  21 | 
  22 |     expect(postResponse.status()).toBe(200);
  23 | 
  24 |     const postData = await postResponse.json();
  25 |     const id = postData.bookingid;
  26 | 
  27 |     console.log('Booking ID:', id);
  28 | 
  29 |     // 2. GET - Fetch booking details
  30 |     const getResponse = await request.get(`${url}/booking/${id}`);
  31 | 
  32 |     expect(getResponse.status()).toBe(200);
  33 | 
  34 |     const getData = await getResponse.json();
  35 | 
  36 |     expect(getData.firstname).toBe('Srinivas');
  37 |     expect(getData.lastname).toBe('QA');
  38 | 
  39 |     console.log('GET Response:', getData);
  40 | 
  41 |     // 4. PUT - Update booking details
  42 |     const putResponse = await request.put(`${url}/booking/${id}`, {
  43 |         headers: {
  44 |             'Content-Type': 'application/json',
  45 |             'Accept': 'application/json'
  46 |         },
  47 |         data: {
  48 |             firstname: 'Srinivas Updated',
  49 |             lastname: 'Automation',
  50 |             totalprice: 1000,
  51 |             depositpaid: true,
  52 |             bookingdates: {
  53 |                 checkin: '2026-11-15',
  54 |                 checkout: '2026-11-18'
  55 |             },
  56 |             additionalneeds: 'Breakfast'
  57 |         }
  58 |     });
  59 | 
> 60 |     expect(putResponse.status()).toBe(200);
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  61 | 
  62 |     console.log('PUT Response:', await putResponse.json());
  63 | 
  64 |     // 5. GET - Verify updated booking
  65 |     const verifyResponse = await request.get(`${url}/booking/${id}`);
  66 | 
  67 |     expect(verifyResponse.status()).toBe(200);
  68 | 
  69 |     const updatedData = await verifyResponse.json();
  70 | 
  71 |     console.log('Updated Booking:', updatedData);
  72 | 
  73 | });
  74 | 
```