import { test as base } from '@playwright/test';
import { ProductPage } from '../pages/product.page';
import { CartPage } from '../pages/cart.page';
export const test = base.extend<{ productPage: ProductPage; cartPage: CartPage }>({
  productPage: async ({ page }, use) => { await use(new ProductPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); }
});
export { expect } from '@playwright/test';
