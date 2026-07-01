import { Page } from '@playwright/test';
import { ProductPage } from '../pages/product';
import { test as base } from '@playwright/test';

type MyFixtures = {
  productPage: ProductPage;
};

export const test = base.extend<MyFixtures>({
  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);

    await productPage.goto();

    await use(productPage);
  },
});
