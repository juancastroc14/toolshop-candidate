# Ejercicio 2 – Diseño de casos de prueba utilizando IA (en vivo)

Sistema bajo prueba: **Toolshop** (https://practicesoftwaretesting.com/) — flujo de **Carrito + Checkout/Pago**.
Historia de usuario: ver [`historia-usuario.md`](./historia-usuario.md).

> Ejercicio **en vivo**: no hay entregables previos ni plantillas. El candidato trabaja en el momento
> y **explica y defiende** sus decisiones a medida que avanza.

## Qué debe construir el candidato

1. **Análisis de la historia** — identificar las reglas de negocio (explícitas e implícitas) a partir
   de `historia-usuario.md`.
2. **Selección y justificación de técnicas** — elegir y justificar una o varias técnicas de diseño:
   partición de equivalencia, valores límite, tabla de decisión y/o transición de estados.
3. **Prompt reutilizable** — construir un prompt que transforme historias de usuario en casos de prueba
   aplicando las técnicas seleccionadas (debe servir para otra historia distinta, no solo para esta).
4. **Ejecución con IA** — correr el prompt en el LLM / harness de su preferencia.
5. **Validación crítica de lo generado** — contrastar los casos contra los criterios de aceptación e
   identificar **omisiones, duplicidades, inconsistencias y supuestos no sustentados**.
6. **Refinamiento** — ajustar el prompt cuando sea necesario y volver a verificar.

Cada caso de prueba debe incluir: **precondición, datos, pasos y resultado esperado**, y mapear al
criterio de aceptación o regla de negocio que valida.

## Qué se evalúa

| Dimensión | Qué se observa |
|---|---|
| Análisis | ¿Extrajo todas las reglas, incluidas las implícitas? |
| Técnicas | ¿Justifica por qué cada técnica aplica a cada regla? |
| Prompt | ¿Es reutilizable, parametrizable y fuerza cobertura (clases válidas e inválidas)? |
| Validación crítica | ¿Detectó fallos de la IA en lugar de aceptarlos sin más? |
| Refinamiento | ¿Iteró el prompt con evidencia del antes/después? |
| Defensa técnica | ¿Explica y sostiene sus decisiones? |

## Reglas del ejercicio
- Se permite usar IA (es el objetivo del ejercicio).
- No se vale inventar reglas que la historia no define; todo supuesto debe declararse y justificarse.
- No marcar como "válido/confirmado" ningún caso con datos inválidos.
