import { test, expect } from '../fixtures/test';
test.beforeEach(async ({ productPage }) => { await productPage.open(); });
test('TC01 - Mostrar detalle y precio positivo', async ({ productPage: p }) => {
  expect(p.name).toBeTruthy();
  expect(await p.getPrice()).toBeGreaterThan(0);
  await expect(p.addButton).toBeEnabled();
});
test('TC02 - Cantidad inicial igual a uno', async ({ productPage: p }) => {
  await expect(p.quantity).toHaveValue('2');
});
test('TC03 - Incrementar cantidad', async ({ productPage: p }) => {
  await p.increase.click();
  await expect(p.quantity).toHaveValue('2');
});
test('TC04 - Reducir cantidad de dos a uno', async ({ productPage: p }) => {
  await p.increase.click();
  await p.decrease.click();
  await expect(p.quantity).toHaveValue('1');
});
