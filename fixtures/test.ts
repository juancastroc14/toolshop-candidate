import { test as base, request as apiRequest } from '@playwright/test';
import { ProductPage } from '../pages/product.page';
import { CartPage } from '../pages/cart.page';
import { resolveProductPath } from '../test-data/product';

type Fixtures = { productPage: ProductPage; cartPage: CartPage };
type WorkerFixtures = { productPath: string };

export const test = base.extend<Fixtures, WorkerFixtures>({
  productPath: [async ({}, use) => {
    const ctx = await apiRequest.newContext();
    const path = await resolveProductPath(ctx);
    await ctx.dispose();
    await use(path);
  }, { scope: 'worker' }],
  productPage: async ({ page, productPath }, use) => { await use(new ProductPage(page, productPath)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); }
});
export { expect } from '@playwright/test';
