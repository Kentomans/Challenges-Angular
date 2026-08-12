# Reto 2: Contador de vocales

## Objetivo

Practicar ciclos, strings y contadores.

## Lo que debes hacer

Crea una funcion que reciba un texto y regrese cuantas vocales tiene.

Debes contar estas vocales:

- `a`
- `e`
- `i`
- `o`
- `u`

Debe funcionar con mayusculas y minusculas.

## Requisitos

- La funcion debe llamarse `contarVocales`.
- Debe recibir un solo parametro: `texto`.
- Debe regresar un numero.
- No cuentes espacios, numeros ni consonantes.

## Ejemplos esperados

```ts
contarVocales('Hola'); // 2
contarVocales('Angular'); // 3
contarVocales('XYZ'); // 0
contarVocales('AEIOU'); // 5
```

## Pistas

- Puedes convertir el texto a minusculas con `toLowerCase()`.
- Puedes recorrer el texto con `for`.
- Puedes usar `includes()` para saber si una letra es vocal.

## Criterios de aceptacion

- Cuenta vocales en mayusculas y minusculas.
- Regresa `0` si no hay vocales.
- No modifica el texto original.
