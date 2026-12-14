import { type APIRequestContext } from '@playwright/test';

export const API_BASE = process.env.API_BASE || 'https://api.practicesoftwaretesting.com';

// El sitio demo re-siembra su BD periódicamente y los IDs de producto cambian,
// por eso resolvemos un producto válido en tiempo de ejecución en vez de hardcodearlo.
export async function resolveProductPath(request: APIRequestContext): Promise<string> {
  const res = await request.get(`${API_BASE}/products?page=1`);
  if (!res.ok()) throw new Error(`No se pudo obtener el catálogo: HTTP ${res.status()}`);
  const body = await res.json();
  const first = body.data?.[0];
  if (!first?.id) throw new Error('Catálogo vacío: no hay productos disponibles');
  return `/product/${first.id}`;
}
