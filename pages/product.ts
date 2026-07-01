import { Page } from '@playwright/test';

export class ProductPage {
  constructor(public page: Page) {}

  async goto() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  async addToCart(productName: string) {
    // TODO: implement product selection and add to cart.
  }

  async getProductTitle() {
    // TODO: return the visible product title from the page.
    return this.page.locator('.inventory_item_name').first();
  }
}
