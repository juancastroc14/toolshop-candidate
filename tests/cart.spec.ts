import { test, expect } from '../fixtures/test';
test.beforeEach(async ({ productPage }) => { await productPage.open(); });
test('TC05 - Agregar una unidad y validar producto', async ({ productPage: p, cartPage: c }) => {
  const name = await p.getName();
  await p.addToCart(); await p.openCart();
  await expect(c.row(name)).toBeVisible();
  await expect(c.quantity(name)).toHaveValue('1');
});
test('TC06 - Agregar tres unidades y validar total', async ({ productPage: p, cartPage: c }) => {
  const name = await p.getName(); const price = await p.getPrice();
  await p.addToCart(3); await p.openCart();
  await expect(c.quantity(name)).toHaveValue('3');
  await expect.poll(async () => Number((await c.total.innerText()).replace(/[^0-9.]/g, ''))).toBeCloseTo(price * 2, 2);
});
test('TC07 - Eliminar producto del carrito', async ({ productPage: p, cartPage: c }) => {
  const name = await p.getName();
  await p.addToCart(); await p.openCart();
  await expect(c.row(name)).toBeVisible();
  await c.remove(name);
  await expect(c.row(name)).toHaveCount(0);
});
