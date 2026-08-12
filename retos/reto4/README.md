# Reto 4: Carrito de compras

## Objetivo

Practicar arrays de objetos, acumuladores y calculos simples.

## Lo que debes hacer

Crea una funcion que reciba un carrito de productos y regrese el total a pagar.

Cada producto debe tener esta forma:

```ts
{
  nombre: 'Pan',
  precio: 20,
  cantidad: 2
}
```

El total de cada producto se calcula asi:

```ts
precio * cantidad
```

## Requisitos

- La funcion debe llamarse `calcularTotal`.
- Debe recibir un parametro: `productos`.
- Debe regresar un numero.
- Si el carrito esta vacio, debe regresar `0`.

## Ejemplo esperado

```ts
calcularTotal([
  { nombre: 'Pan', precio: 20, cantidad: 2 },
  { nombre: 'Leche', precio: 25, cantidad: 1 },
  { nombre: 'Manzana', precio: 5, cantidad: 6 }
]); // 95
```

## Criterios de aceptacion

- Suma correctamente varios productos.
- Multiplica `precio * cantidad` en cada producto.
- Regresa `0` si no hay productos.
- No cambia los productos originales.
