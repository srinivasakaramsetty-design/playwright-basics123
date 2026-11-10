# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addcart.spec.ts >> should add Samsung galaxy s6 to the cart
- Location: tests\addcart.spec.ts:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForEvent: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for event "dialog"
============================================================
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - text:             
  - navigation [ref=f1e2]:
    - generic [ref=f1e3]:
      - link "PRODUCT STORE" [ref=f1e4] [cursor=pointer]:
        - /url: index.html
      - list [ref=f1e7]:
        - listitem [ref=f1e8]:
          - link "Home (current)" [ref=f1e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f1e10]: (current)
        - listitem [ref=f1e11]:
          - link "Contact" [ref=f1e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f1e13]:
          - link "About us" [ref=f1e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f1e15]:
          - link "Cart" [ref=f1e16] [cursor=pointer]:
            - /url: cart.html
        - listitem [ref=f1e17]:
          - link "Log in" [ref=f1e18] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem
        - listitem [ref=f1e19]:
          - link "Sign up" [ref=f1e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=f1e22]:
    - generic [ref=f1e25]:
      - list [ref=f1e26]:
        - listitem [ref=f1e27] [cursor=pointer]
        - listitem [ref=f1e28] [cursor=pointer]
        - listitem [ref=f1e29] [cursor=pointer]
      - link:
        - /url: "#myCarousel-2"
      - link:
        - /url: "#myCarousel-2"
    - generic [ref=f1e32]:
      - heading "Samsung galaxy s6" [level=2] [ref=f1e33]
      - separator [ref=f1e34]
      - heading "$360 *includes tax" [level=3] [ref=f1e35]
      - separator [ref=f1e36]
      - generic [ref=f1e37]:
        - list:
          - listitem
        - generic [ref=f1e39]:
          - strong [ref=f1e40]: Product description
          - paragraph [ref=f1e41]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
      - separator [ref=f1e42]
      - link "Add to cart" [active] [ref=f1e45] [cursor=pointer]:
        - /url: "#"
  - generic [ref=f1e47]:
    - generic [ref=f1e50]:
      - heading "About Us" [level=4] [ref=f1e51]
      - paragraph [ref=f1e52]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f1e55]:
      - heading "Get in Touch" [level=4] [ref=f1e56]
      - paragraph [ref=f1e57]: "Address: 2390 El Camino Real"
      - paragraph [ref=f1e58]: "Phone: +440 123456"
      - paragraph [ref=f1e59]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f1e63]
  - contentinfo [ref=f1e65]:
    - paragraph [ref=f1e66]: Copyright © Product Store
```

# Test source

```ts
  1  | import { log } from '../utils/logger';
  2  | import { expect, test } from './fixtures';
  3  | 
  4  | const productDetailsTimeout = 15_000;
  5  | 
  6  | test('should add Samsung galaxy s6 to the cart', async ({ loginPage }) => {
  7  |     const product = 'Samsung galaxy s6';
  8  |     log(`Add-to-cart test started for ${product}`);
  9  | 
  10 |     await loginPage.getByRole('link', { name: product, exact: true }).click();
  11 |     const productName = loginPage.locator('h2.name');
  12 |     const productPrice = loginPage.locator('h3.price-container');
  13 |     const productDescription = loginPage.locator('#more-information');
  14 | 
  15 |     await expect(productName).toBeVisible({ timeout: productDetailsTimeout });
  16 |     await expect(productName).toHaveText(product);
  17 |     await expect(productPrice).toBeVisible();
  18 |     await expect(productPrice).toContainText('$360');
  19 |     await expect(productDescription).toBeVisible();
  20 |     await expect(productDescription).toHaveText(/\S/);
  21 | 
  22 |     const [displayedName, displayedPrice, displayedDescription] = await Promise.all([
  23 |         productName.innerText(),
  24 |         productPrice.innerText(),
  25 |         productDescription.innerText(),
  26 |     ]);
  27 |     
  28 |     log(`Product name: ${displayedName}`);
  29 |     log(`Product price: ${displayedPrice}`);
  30 |     log(`Product description: ${displayedDescription}`);
  31 | 
> 32 |     const addedAlert = loginPage.waitForEvent('dialog');
     |                                  ^ Error: page.waitForEvent: Test timeout of 30000ms exceeded.
  33 |     const addToCartButton = loginPage.getByRole('link', { name: 'Add to cart', exact: true });
  34 |     await addToCartButton.click();
  35 |     const dialog = await addedAlert;
  36 |     expect(dialog.message()).toBe('Product added');
  37 |     await dialog.accept();
  38 | 
  39 |     await loginPage.locator('#cartur').click();
  40 |     const cartRows = loginPage.locator('#tbodyid tr');
  41 |     await expect(cartRows).toHaveCount(1, { timeout: productDetailsTimeout });
  42 |     await expect(cartRows).toContainText(product);
  43 |     log(`${product} added to and verified in the cart`);
  44 | 
  45 |     const secondProduct = 'Nokia lumia 1520';
  46 |     await loginPage.locator("//li[@class='nav-item active']/a").click();
  47 |     await loginPage.getByRole('link', { name: secondProduct, exact: true }).click();
  48 | 
  49 |     await expect(productName).toBeVisible({ timeout: productDetailsTimeout });
  50 |     await expect(productName).toHaveText(secondProduct);
  51 |     await expect(productPrice).toBeVisible();
  52 |     await expect(productPrice).toContainText('$820');
  53 |     await expect(productDescription).toBeVisible();
  54 |     await expect(productDescription).toHaveText(/\S/);
  55 | 
  56 |     const [secondDisplayedName, secondDisplayedPrice, secondDisplayedDescription] = await Promise.all([
  57 |         productName.innerText(),
  58 |         productPrice.innerText(),
  59 |         productDescription.innerText(),
  60 |     ]);
  61 |     log(`Product name: ${secondDisplayedName}`);
  62 |     log(`Product price: ${secondDisplayedPrice}`);
  63 |     log(`Product description: ${secondDisplayedDescription}`);
  64 | 
  65 |     const secondAddedAlert = loginPage.waitForEvent('dialog');
  66 |     await loginPage.getByRole('link', { name: 'Add to cart', exact: true }).click();
  67 |     const secondDialog = await secondAddedAlert;
  68 |     expect(secondDialog.message()).toBe('Product added');
  69 |     await secondDialog.accept();
  70 | 
  71 |     await loginPage.locator('#cartur').click();
  72 |     await expect(cartRows).toHaveCount(2, { timeout: productDetailsTimeout });
  73 |     await expect(cartRows.filter({ hasText: product })).toHaveCount(1);
  74 |     await expect(cartRows.filter({ hasText: secondProduct })).toHaveCount(1);
  75 |     log(`Both ${product} and ${secondProduct} are displayed in the cart`);
  76 | });
```