import { test, expect } from '@playwright/test';

test('Verify Status Code', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    console.log("Status Code:", response.status());

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);


});


test('Create New User', async ({ request }) => {

    // Request Payload
    const requestBody = 
    {
        title: "Playwright API",
        body: "Learning POST Request",
        userId: 1
    };

    // Send POST Request
    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: requestBody
        }
    );

    // Print Status Code
    console.log("Status Code:", response.status());

    // Convert Response to JSON
    const responseBody = await response.json();

    // Print Response Body
    console.log("Response Body:");
    console.log(responseBody);

    // Validate Status Code
    expect(response.status()).toBe(201);

    // Validate Response Body
    expect(responseBody.title).toBe(requestBody.title);
    expect(responseBody.body).toBe(requestBody.body);
    expect(responseBody.userId).toBe(requestBody.userId);

    // Validate ID is generated
    expect(responseBody.id).toBeDefined();
});



test('Update User using PUT', async ({ request }) => {

    // Request Body
    const requestBody = {
        id: 1,
        title: 'Playwright PUT',
        body: 'This record is updated using PUT',
        userId: 1
    };

    // Send PUT Request
    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: requestBody
        }
    );

    // Print Status Code
    console.log("Status Code:", response.status());

    // Print Response Body
    const responseBody = await response.json();
    console.log("Response Body:");
    console.log(responseBody);

    // Validations
    expect(response.status()).toBe(200);
    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Playwright PUT');
    expect(responseBody.body).toBe('This record is updated using PUT');
    expect(responseBody.userId).toBe(1);
});


test('Update User using PATCH', async ({ request }) => {

    // Request Body
    const requestBody = {
        title: 'Playwright PATCH'
    };

    // Send PATCH Request
    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: requestBody
        }
    );

    // Print Status Code
    console.log("Status Code:", response.status());

    // Print Response Body
    const responseBody = await response.json();
    console.log("Response Body:");
    console.log(responseBody);

    // Validations
    expect(response.status()).toBe(200);
    expect(responseBody.title).toBe('Playwright PATCH');
});


test('Delete User', async ({ request }) => {

    // Send DELETE Request
    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    // Print Status Code
    console.log("Status Code:", response.status());

    // Print Response Body
    const responseBody = await response.text();

    console.log("Response Body:", responseBody);

    // Validate Status Code
    expect(response.status()).toBe(200);
});