# Reto 3: Numero mayor en una lista

## Objetivo

Practicar arrays, ciclos y comparaciones.

## Lo que debes hacer

Crea una funcion que reciba una lista de numeros y regrese el numero mayor.

## Requisitos

- La funcion debe llamarse `obtenerMayor`.
- Debe recibir un parametro: `numeros`.
- Si la lista esta vacia, debe regresar `null`.
- No uses `Math.max(...numeros)` para resolverlo directamente.

## Ejemplos esperados

```ts
obtenerMayor([1, 5, 2]); // 5
obtenerMayor([-10, -3, -20]); // -3
obtenerMayor([7]); // 7
obtenerMayor([]); // null
```

## Pistas

- Guarda el primer numero como mayor inicial.
- Recorre la lista desde el segundo elemento.
- Si encuentras un numero mas grande, actualiza el mayor.

## Criterios de aceptacion

- Funciona con numeros positivos.
- Funciona con numeros negativos.
- Funciona con una lista de un solo numero.
- Regresa `null` cuando la lista esta vacia.
