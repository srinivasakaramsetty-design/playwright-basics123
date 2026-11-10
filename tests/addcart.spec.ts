import { log } from '../utils/logger';
import { expect, test } from './fixtures';

const productDetailsTimeout = 15_000;

test('should add Samsung galaxy s6 to the cart', async ({ loginPage }) => {
    const product = 'Samsung galaxy s6';
    log(`Add-to-cart test started for ${product}`);

    await loginPage.getByRole('link', { name: product, exact: true }).click();
    const productName = loginPage.locator('h2.name');
    const productPrice = loginPage.locator('h3.price-container');
    const productDescription = loginPage.locator('#more-information');

    await expect(productName).toBeVisible({ timeout: productDetailsTimeout });
    await expect(productName).toHaveText(product);
    await expect(productPrice).toBeVisible();
    await expect(productPrice).toContainText('$360');
    await expect(productDescription).toBeVisible();
    await expect(productDescription).toHaveText(/\S/);

    const [displayedName, displayedPrice, displayedDescription] = await Promise.all([
        productName.innerText(),
        productPrice.innerText(),
        productDescription.innerText(),
    ]);
    
    log(`Product name: ${displayedName}`);
    log(`Product price: ${displayedPrice}`);
    log(`Product description: ${displayedDescription}`);

    const addedAlert = loginPage.waitForEvent('dialog');
    const addToCartButton = loginPage.getByRole('link', { name: 'Add to cart', exact: true });
    await addToCartButton.click();
    const dialog = await addedAlert;
    expect(dialog.message()).toBe('Product added');
    await dialog.accept();

    await loginPage.locator('#cartur').click();
    const cartRows = loginPage.locator('#tbodyid tr');
    await expect(cartRows).toHaveCount(1, { timeout: productDetailsTimeout });
    await expect(cartRows).toContainText(product);
    log(`${product} added to and verified in the cart`);

    const secondProduct = 'Nokia lumia 1520';
    await loginPage.locator("//li[@class='nav-item active']/a").click();
    await loginPage.getByRole('link', { name: secondProduct, exact: true }).click();

    await expect(productName).toBeVisible({ timeout: productDetailsTimeout });
    await expect(productName).toHaveText(secondProduct);
    await expect(productPrice).toBeVisible();
    await expect(productPrice).toContainText('$820');
    await expect(productDescription).toBeVisible();
    await expect(productDescription).toHaveText(/\S/);

    const [secondDisplayedName, secondDisplayedPrice, secondDisplayedDescription] = await Promise.all([
        productName.innerText(),
        productPrice.innerText(),
        productDescription.innerText(),
    ]);
    log(`Product name: ${secondDisplayedName}`);
    log(`Product price: ${secondDisplayedPrice}`);
    log(`Product description: ${secondDisplayedDescription}`);

    const secondAddedAlert = loginPage.waitForEvent('dialog');
    await loginPage.getByRole('link', { name: 'Add to cart', exact: true }).click();
    const secondDialog = await secondAddedAlert;
    expect(secondDialog.message()).toBe('Product added');
    await secondDialog.accept();

    await loginPage.locator('#cartur').click();
    await expect(cartRows).toHaveCount(2, { timeout: productDetailsTimeout });
    await expect(cartRows.filter({ hasText: product })).toHaveCount(1);
    await expect(cartRows.filter({ hasText: secondProduct })).toHaveCount(1);
    log(`Both ${product} and ${secondProduct} are displayed in the cart`);
});