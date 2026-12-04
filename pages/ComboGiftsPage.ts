import { Page, Locator } from '@playwright/test';
import { BasePage_SOLID } from './BasePage_SOLID';

export interface ProductInfo {
    name: string;
    price: string;
}

export class ComboGiftsPage extends BasePage_SOLID {
    readonly productCards: Locator;
    readonly productNames: Locator;

    constructor(page: Page) {
        super(page);
        this.productCards = page.locator('.catalogueV2Repeater');
        this.productNames = this.productCards.locator('.catalogueV2heading');
    }

    async goto(): Promise<void> {
        await this.navigate('https://www.kapruka.com/online/combogifts');
    }

    async isLoaded(): Promise<void> {
        await this.productNames.first().waitFor({ state: 'visible', timeout: 20000 });
    }

    async getFirstProductName(): Promise<string> {
        const nameLocator = this.productNames.first();
        await nameLocator.waitFor({ state: 'visible', timeout: 20000 });
        return (await nameLocator.innerText()).trim();
    }

    async getFirstProductPrice(): Promise<string> {
        const priceLocator = this.productCards.first().locator('.catalogueV2Content');
        await priceLocator.waitFor({ state: 'visible', timeout: 20000 });
        return (await priceLocator.innerText()).trim();
    }
}
