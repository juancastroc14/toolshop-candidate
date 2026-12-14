import { type Page } from '@playwright/test';
export class CartPage {
  constructor(private readonly page: Page) {}
  readonly rows = this.page.locator('tbody tr').filter({ has: this.page.getByTestId('product-title') });
  readonly total = this.page.getByTestId('cart-total');
  row(name: string) { return this.rows.filter({ has: this.page.getByTestId('product-title').filter({ hasText: name }) }); }
  quantity(name: string) { return this.row(name).getByTestId('product-quantity'); }
  async remove(name: string) { await this.row(name).getByTestId('product-delete').click(); }
}
