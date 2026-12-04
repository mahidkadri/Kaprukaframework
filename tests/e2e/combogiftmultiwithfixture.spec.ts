
import { test, expect } from '@playwright/test';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';
import { ComboGiftsPage } from '../../pages/combomultigiftspage';

const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authenticated Combo Gifts Page', () => {
    let comboPage: ComboGiftsPage;

    test.beforeEach(async ({ page }) => {
        if (!TEST_EMAIL || !TEST_PASSWORD) {
            throw new Error(
                'Missing TEST_EMAIL or TEST_PASSWORD. Add them to config/.env.qa, .env.dev, or .env.prod.'
            );
        }

        const loginPage = new LoginPage_SOLID(page);
        await loginPage.goto();
        await loginPage.isLoaded();
        await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
        await loginPage.verifyLoginSuccess();

        comboPage = new ComboGiftsPage(page);
        await comboPage.goto();
        await comboPage.isLoaded();
    });

    test('should get the first product name', async () => {
        const name = await comboPage.getFirstProductName();

        console.log('First product name:', name);
        expect(name).toBeTruthy();
    });

    test('should get the first product price in USD format', async () => {
        const price = await comboPage.getFirstProductPrice();

        console.log('First product price:', price);
        expect(price).toMatch(/^US\$/);
    });

    test('should list all products with name and price', async () => {
        const products = await comboPage.listAllProducts();

        console.log(`Found ${products.length} products:`);
        products.forEach((product, index) => {
            console.log(`${index + 1}. ${product.name} - ${product.price}`);
        });

        expect(products.length).toBeGreaterThan(0);
        products.forEach(product => {
            expect(product.name).toBeTruthy();
        });
    });

    test('every listed product should have a valid USD price', async () => {
        const products = await comboPage.listAllProducts();

        expect(products.length).toBeGreaterThan(0);
        products.forEach(product => {
            expect(product.price).toMatch(/^US\$[\d,]+(\.\d{2})?$/);
        });
    });

    test('the first product should match getFirstProductName and getFirstProductPrice', async () => {
        const name = await comboPage.getFirstProductName();
        const price = await comboPage.getFirstProductPrice();
        const products = await comboPage.listAllProducts();

        expect(products.length).toBeGreaterThan(0);

        const firstProduct = products[0];
        expect(firstProduct.name).toBe(name);
        expect(firstProduct.price).toBe(price);
    });
});