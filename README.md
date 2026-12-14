# Toolshop QA – Evaluación técnica

Node 22, npm, Java 17 (CLI Allure 2), conexión a Internet.

```bash
npm install
npx playwright install chromium
npm run typecheck
npm test
npm run allure:generate
npm run allure:open
```

Ejecutar con navegador visible: `npm run test:headed`. Depurar: `npm run test:ui`.
Los resultados se limpian antes de npm test y test:headed. Generar Allure incluso si las pruebas fallan, ejecutando el comando por separado.

Cada caso utiliza un contexto independiente. El precio y nombre se leen de la interfaz. Se asume producto disponible y moneda con punto decimal. No se crean cuentas ni pedidos.

Estado: código preparado, no ejecutado contra el sitio; el entorno de generación no tiene acceso DNS al sitio ni dependencias instaladas. Verificar selectores data-test, disponibilidad del producto, versiones npm y comportamiento antes de distribuir. No se incluye lockfile; npm install lo generará.

## Actividad
Ejecutar los casos, diagnosticar y corregir errores, mejorar la calidad y entregar código, reporte Allure y explicación de cambios. No eliminar escenarios ni reducir las validaciones para conseguir resultados verdes. Se permite IA.
