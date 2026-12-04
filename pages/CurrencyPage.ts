import { Page, Locator, expect } from '@playwright/test';
import { BasePage_SOLID } from './BasePage_SOLID';

export class CurrencyPage extends BasePage_SOLID {
    readonly currencyDropdown: Locator;

    constructor(page: Page) {
        super(page);
        this.currencyDropdown = page.getByRole('combobox', { name: 'Select Currency' });
    }

    async goto(): Promise<void> {
        await this.navigate('/');
    }

    async isLoaded(): Promise<void> {
        await expect(this.currencyDropdown).toBeVisible();
    }

    async selectCurrency(currency: 'INR' | 'USD'): Promise<void> {
        await this.currencyDropdown.selectOption({ label: currency });
    }

    async verifyCurrency(expected: string): Promise<void> {
        await expect(this.currencyDropdown).toHaveValue(expected);
    }
}