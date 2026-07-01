import {Page,expect} from '@playwright/test';

export class LoginPage {
    constructor(public page: Page) {}

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username: string, password: string) {
        await this.page.fill('#user-name', username);
        await this.page.fill('#password', password);
        await Promise.all([
            this.page.waitForURL('**/inventory.html'),
            this.page.click('#login-button'),
        ]);
    }
}

