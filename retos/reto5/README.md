# Reto 5: Buscador de tareas pendientes

## Objetivo

Practicar arrays de objetos, filtros y valores booleanos.

## Lo que debes hacer

Crea una funcion que reciba una lista de tareas y regrese solo las tareas que no estan completadas.

Cada tarea debe tener esta forma:

```ts
{
  id: 1,
  titulo: 'Estudiar Angular',
  completada: false
}
```

## Requisitos

- La funcion debe llamarse `obtenerPendientes`.
- Debe recibir un parametro: `tareas`.
- Debe regresar un nuevo array.
- No debes modificar el array original.
- Una tarea pendiente es una tarea con `completada: false`.

## Ejemplo esperado

```ts
obtenerPendientes([
  { id: 1, titulo: 'Estudiar Angular', completada: false },
  { id: 2, titulo: 'Practicar componentes', completada: true },
  { id: 3, titulo: 'Repasar TypeScript', completada: false }
]);
```

Debe regresar:

```ts
[
  { id: 1, titulo: 'Estudiar Angular', completada: false },
  { id: 3, titulo: 'Repasar TypeScript', completada: false }
]
```

## Criterios de aceptacion

- Regresa solo tareas pendientes.
- Regresa un array vacio si todas estan completadas.
- No modifica la lista original.
- El resultado mantiene los objetos de tarea con su informacion completa.
