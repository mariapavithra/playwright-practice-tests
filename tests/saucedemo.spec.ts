import {expect} from '@playwright/test';
import {test} from '../fixtures/login';

test.describe('SauceDemo Tests', () => {
    test('Navigate to the page and verify title', async ({page}) => {
        await page.goto('https://www.saucedemo.com/');
        await expect(page).toHaveTitle('Swag Labs');
    });

    test('Login with valid credentials', async ({loggedInPage}) => {
        await expect(loggedInPage).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(loggedInPage.locator('.inventory_list')).toBeVisible();
    });

    test('Login with invalid credentials shows an error message', async ({page}) => {
        await page.goto('https://www.saucedemo.com/');
        await page.fill('#user-name', 'invalid_user');
        await page.fill('#password', 'wrong_password');
        await page.click('#login-button');

        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText(
            'Epic sadface: Username and password do not match any user in this service'
        );
    });
});
