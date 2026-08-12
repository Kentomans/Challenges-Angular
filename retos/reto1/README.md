# Reto 1: Validador de edad

## Objetivo

Practicar condicionales, comparaciones y mensajes claros.

## Lo que debes hacer

Crea una funcion que reciba una edad y regrese un mensaje segun estas reglas:

- Si la edad es menor que `0`, regresa: `Edad invalida`.
- Si la edad esta entre `0` y `12`, regresa: `Eres menor`.
- Si la edad esta entre `13` y `17`, regresa: `Eres adolescente`.
- Si la edad esta entre `18` y `64`, regresa: `Eres adulto`.
- Si la edad es `65` o mayor, regresa: `Eres adulto mayor`.

## Requisitos

- La funcion debe llamarse `clasificarEdad`.
- Debe recibir un solo parametro: `edad`.
- No uses prompts ni alerts.
- Muestra el resultado en pantalla o en consola.

## Ejemplos esperados

```ts
clasificarEdad(-1); // Edad invalida
clasificarEdad(8); // Eres menor
clasificarEdad(15); // Eres adolescente
clasificarEdad(30); // Eres adulto
clasificarEdad(70); // Eres adulto mayor
```

## Criterios de aceptacion

- Cada rango devuelve el mensaje correcto.
- Los limites funcionan bien: `0`, `12`, `13`, `17`, `18`, `64`, `65`.
- El codigo es facil de leer.
