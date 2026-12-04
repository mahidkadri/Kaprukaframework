import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SauceDemoLoginPage extends BasePage {
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly inventoryList: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.inventoryList = page.locator('.inventory_list');
    }

    async goto(): Promise<void> {
        await this.navigate('https://www.saucedemo.com/');
    }

    async isLoaded(): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }

    async login(username: string, password: string): Promise<void> {
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
    }

    async verifyLoginSuccess(): Promise<void> {
        await expect(this.page).toHaveURL(/inventory\.html/);
        await expect(this.inventoryList).toBeVisible();
    }
}
