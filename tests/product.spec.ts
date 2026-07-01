import { expect } from '@playwright/test';
import { test } from '../fixtures/product';

test.describe('Product Page Tests', () => {
  test('should navigate to the product page and display product details', async ({ productPage }) => {
    await productPage.goto();

    // Add assertions for page elements and behavior here.
    await expect(productPage.page).toHaveURL(/inventory.html/);
  });
});
