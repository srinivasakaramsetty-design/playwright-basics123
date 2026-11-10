# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> should login successfully
- Location: tests\login.spec.ts:5:1

# Error details

```
Test timeout of 30000ms exceeded while setting up "loggedInPage".
```

```
Error: page.waitForSelector: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#nameofuser') to be visible
    57 × locator resolved to hidden <a href="#" id="nameofuser" class="nav-link"></a>

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - text:             
  - navigation [ref=f1e2]:
    - link "PRODUCT STORE" [ref=f1e3] [cursor=pointer]:
      - /url: index.html
    - list [ref=f1e6]:
      - listitem [ref=f1e7]:
        - link "Home (current)" [ref=f1e8] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=f1e9]: (current)
      - listitem [ref=f1e10]:
        - link "Contact" [ref=f1e11] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f1e12]:
        - link "About us" [ref=f1e13] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f1e14]:
        - link "Cart" [ref=f1e15] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=f1e16]:
        - link "Log in" [ref=f1e17] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=f1e18]:
        - link "Sign up" [ref=f1e19] [cursor=pointer]:
          - /url: "#"
    - generic [ref=f1e21]:
      - list [ref=f1e22]:
        - listitem [ref=f1e23] [cursor=pointer]
        - listitem [ref=f1e24] [cursor=pointer]
        - listitem [ref=f1e25] [cursor=pointer]
      - generic [ref=f1e26]:
        - img "Second slide" [ref=f1e28]
        - img "Third slide" [ref=f1e30]
      - button "Previous" [ref=f1e31] [cursor=pointer]
      - button "Next" [ref=f1e34] [cursor=pointer]
  - generic [ref=f1e38]:
    - generic [ref=f1e40]:
      - link "CATEGORIES" [ref=f1e41] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=f1e42] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=f1e43] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=f1e44] [cursor=pointer]:
        - /url: "#"
    - generic [ref=f1e45]:
      - generic [ref=f1e46]:
        - generic [ref=f1e48]:
          - link [ref=f1e49] [cursor=pointer]:
            - /url: prod.html?idp_=1
          - generic [ref=f1e50]:
            - heading [level=4] [ref=f1e51]:
              - link "Samsung galaxy s6" [ref=f1e52] [cursor=pointer]:
                - /url: prod.html?idp_=1
            - heading "$360" [level=5] [ref=f1e53]
            - paragraph [ref=f1e54]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
        - generic [ref=f1e56]:
          - link [ref=f1e57] [cursor=pointer]:
            - /url: prod.html?idp_=2
          - generic [ref=f1e58]:
            - heading [level=4] [ref=f1e59]:
              - link "Nokia lumia 1520" [ref=f1e60] [cursor=pointer]:
                - /url: prod.html?idp_=2
            - heading "$820" [level=5] [ref=f1e61]
            - paragraph [ref=f1e62]: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
        - generic [ref=f1e64]:
          - link [ref=f1e65] [cursor=pointer]:
            - /url: prod.html?idp_=3
          - generic [ref=f1e66]:
            - heading [level=4] [ref=f1e67]:
              - link "Nexus 6" [ref=f1e68] [cursor=pointer]:
                - /url: prod.html?idp_=3
            - heading "$650" [level=5] [ref=f1e69]
            - paragraph [ref=f1e70]: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
        - generic [ref=f1e72]:
          - link [ref=f1e73] [cursor=pointer]:
            - /url: prod.html?idp_=4
          - generic [ref=f1e74]:
            - heading [level=4] [ref=f1e75]:
              - link "Samsung galaxy s7" [ref=f1e76] [cursor=pointer]:
                - /url: prod.html?idp_=4
            - heading "$800" [level=5] [ref=f1e77]
            - paragraph [ref=f1e78]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
        - generic [ref=f1e80]:
          - link [ref=f1e81] [cursor=pointer]:
            - /url: prod.html?idp_=5
          - generic [ref=f1e82]:
            - heading [level=4] [ref=f1e83]:
              - link "Iphone 6 32gb" [ref=f1e84] [cursor=pointer]:
                - /url: prod.html?idp_=5
            - heading "$790" [level=5] [ref=f1e85]
            - paragraph [ref=f1e86]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
        - generic [ref=f1e88]:
          - link [ref=f1e89] [cursor=pointer]:
            - /url: prod.html?idp_=6
          - generic [ref=f1e90]:
            - heading [level=4] [ref=f1e91]:
              - link "Sony xperia z5" [ref=f1e92] [cursor=pointer]:
                - /url: prod.html?idp_=6
            - heading "$320" [level=5] [ref=f1e93]
            - paragraph [ref=f1e94]: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
        - generic [ref=f1e96]:
          - link [ref=f1e97] [cursor=pointer]:
            - /url: prod.html?idp_=7
          - generic [ref=f1e98]:
            - heading [level=4] [ref=f1e99]:
              - link "HTC One M9" [ref=f1e100] [cursor=pointer]:
                - /url: prod.html?idp_=7
            - heading "$700" [level=5] [ref=f1e101]
            - paragraph [ref=f1e102]: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
        - generic [ref=f1e104]:
          - link [ref=f1e105] [cursor=pointer]:
            - /url: prod.html?idp_=8
          - generic [ref=f1e106]:
            - heading [level=4] [ref=f1e107]:
              - link "Sony vaio i5" [ref=f1e108] [cursor=pointer]:
                - /url: prod.html?idp_=8
            - heading "$790" [level=5] [ref=f1e109]
            - paragraph [ref=f1e110]: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
        - generic [ref=f1e112]:
          - link [ref=f1e113] [cursor=pointer]:
            - /url: prod.html?idp_=9
          - generic [ref=f1e114]:
            - heading [level=4] [ref=f1e115]:
              - link "Sony vaio i7" [ref=f1e116] [cursor=pointer]:
                - /url: prod.html?idp_=9
            - heading "$790" [level=5] [ref=f1e117]
            - paragraph [ref=f1e118]: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
      - list [ref=f1e120]:
        - listitem [ref=f1e121]:
          - button "Previous" [ref=f1e122]
        - listitem [ref=f1e123]:
          - button "Next" [ref=f1e124] [cursor=pointer]
  - generic [ref=f1e126]:
    - generic [ref=f1e129]:
      - heading "About Us" [level=4] [ref=f1e130]
      - paragraph [ref=f1e131]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f1e134]:
      - heading "Get in Touch" [level=4] [ref=f1e135]
      - paragraph [ref=f1e136]: "Address: 2390 El Camino Real"
      - paragraph [ref=f1e137]: "Phone: +440 123456"
      - paragraph [ref=f1e138]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f1e142]
  - contentinfo [ref=f1e144]:
    - paragraph [ref=f1e145]: Copyright © Product Store
```

# Test source

```ts
  1  | import { test as base, expect, type Page } from '@playwright/test';
  2  | import fs from 'fs';
  3  | import { readLoginConfig } from '../utils/configReader';
  4  | import { log } from '../utils/logger';
  5  | 
  6  | type Fixtures = {
  7  |     loginPage: Page;
  8  |     loggedInPage: Page;
  9  | };
  10 | 
  11 | export const test = base.extend<Fixtures>({
  12 | 
  13 |     loginPage: async ({ page }, use) => {
  14 | 
  15 |         log('Application launch started');
  16 | 
  17 |         const { baseUrl } = await readLoginConfig();
  18 | 
  19 |         await page.goto(baseUrl);
  20 | 
  21 |         log('Application launched successfully');
  22 | 
  23 |         await use(page);
  24 |     },
  25 | 
  26 |     loggedInPage: async ({ loginPage }, use) => {
  27 | 
  28 |         const { username, password } = await readLoginConfig();
  29 | 
  30 |         log('Login process started');
  31 | 
  32 |         await loginPage.locator('#login2').click();
  33 |         await loginPage.locator('#loginusername').fill(username);
  34 |         await loginPage.locator('#loginpassword').fill(password);
  35 | 
  36 |         await loginPage.locator("//button[normalize-space()='Log in']").click();
  37 | 
> 38 |         await loginPage.waitForSelector('#nameofuser', { state: 'visible' });
     |                         ^ Error: page.waitForSelector: Test timeout of 30000ms exceeded.
  39 | 
  40 |         log('Login successful');
  41 | 
  42 |         await use(loginPage);
  43 |     },
  44 | });
  45 | 
  46 | // Automatic screenshot on failure
  47 | test.afterEach(async ({ page }, testInfo) => {
  48 | 
  49 |     if (testInfo.status !== testInfo.expectedStatus) {
  50 | 
  51 |         fs.mkdirSync('screenshots', { recursive: true });
  52 | 
  53 |         await page.screenshot({
  54 |             path: `screenshots/${testInfo.title.replace(/\s+/g, '_')}.png`,
  55 |             fullPage: true
  56 |         });
  57 | 
  58 |         log('Test failed: ' + testInfo.title);
  59 |         log('Failure screenshot captured');
  60 |     }
  61 | });
  62 | 
  63 | export { expect };
  64 | 
```