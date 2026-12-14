import { expect, type Page } from '@playwright/test';
import { product } from '../test-data/product';
export class ProductPage {
  constructor(private readonly page: Page) {}
  readonly name = this.page.getByTestId('product-name');
  readonly price = this.page.getByTestId('unit-price');
  readonly quantity = this.page.getByTestId('quantity');
  readonly increase = this.page.getByTestId('increment-quantity');
  readonly decrease = this.page.getByTestId('decrease-quantity');
  readonly addButton = this.page.getByTestId('add-to-cart');
  readonly cartLink = this.page.getByTestId('nav-cart');
  readonly cartCount = this.page.getByTestId('cart-quantity');
  async open() { await this.page.goto(product.path); await expect(this.name).toBeVisible(); }
  async addToCart(count = 1) {
    await this.quantity.fill(String(count));
    await this.addButton.click();
    await expect(this.cartCount).toHaveText(String(count));
  }
  async openCart() { this.cartLink.click(); }
  async getName() { return (await this.name.innerText()).trim(); }
  async getPrice() { return Number((await this.price.innerText()).replace(/[^0-9.]/g, '')); }
}
