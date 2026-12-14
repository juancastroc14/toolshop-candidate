# Historia de usuario – Checkout y pago (Toolshop)

## HU-01 — Completar el pago de un pedido

**Como** cliente registrado de Toolshop
**quiero** finalizar la compra de los productos de mi carrito eligiendo un método de pago
**para** confirmar mi pedido y recibir un número de pedido.

### Contexto del flujo (SUT real)
El checkout de Toolshop tiene 4 pasos secuenciales:
1. **Carrito** (revisar cantidades/subtotal)
2. **Iniciar sesión** (obligatorio para continuar)
3. **Dirección de facturación**
4. **Pago** (selección de método + datos) → **Confirmación** (número de pedido)

Métodos de pago disponibles: *Bank Transfer, Cash on Delivery, Credit Card, Gift Card, Buy Now Pay Later*.

---

## Criterios de aceptación

**CA-01 (Gate de sesión).** Si el usuario no ha iniciado sesión, al pasar del carrito al checkout el
sistema exige autenticación antes de mostrar la dirección de facturación.

**CA-02 (Carrito no vacío).** No se puede iniciar el checkout con el carrito vacío.

**CA-03 (Cantidades válidas).** La cantidad de cada ítem debe ser un entero entre **1 y 99**.
Fuera de ese rango el sistema no permite continuar.

**CA-04 (Total).** El total a pagar = Σ(precio_unitario × cantidad) de todos los ítems, con 2 decimales.

**CA-05 (Dirección obligatoria).** Los campos de dirección (street, city, state, country, postal_code)
son obligatorios; si falta alguno no se habilita el paso de pago.

**CA-06 (Selección de método).** El pago no se procesa hasta seleccionar un método y completar sus
datos específicos:
- *Credit Card*: número de tarjeta (formato `####-####-####-####`), fecha de expiración (`MM/YYYY`,
  no vencida), CVV (3 dígitos), nombre del titular (no vacío).
- *Gift Card*: número de gift card (no vacío) + código de validación.
- *Bank Transfer*: bank name, account name, account number (no vacíos).
- *Cash on Delivery*: no requiere datos adicionales.
- *Buy Now Pay Later*: requiere seleccionar número de cuotas (una opción de la lista: 3, 6, 9, 12).

**CA-07 (Confirmación).** Con datos válidos y método completo, al confirmar el sistema muestra el
mensaje de pago exitoso y persiste el pedido (estado "confirmado").

**CA-08 (Rechazo).** Con datos de pago inválidos el sistema muestra un error y **no** confirma el pedido;
el usuario permanece en el paso de pago.

### Reglas / supuestos a explicitar por el candidato
- El CVV es de 3 dígitos (equivalencia: 2 / 3 / 4 dígitos; no numérico).
- La fecha de expiración vencida se rechaza (valor límite: mes/año actual vs. anterior).
- La cantidad acepta 1..99 (valores límite: 0, 1, 99, 100).
- ¿Qué pasa con decimales o negativos en cantidad? (supuesto a sustentar).
