import { Component } from '@angular/core';

type Producto = {
  nombre: string;
  precio: number;
  cantidad: number;
};

@Component({
  selector: 'app-reto4',
  imports: [],
  templateUrl: './reto4.html',
  styleUrl: './reto4.css',
})
export class Reto4 {
  productos: Producto[] = [
    { nombre: 'Pan', precio: 20, cantidad: 2 },
    { nombre: 'Leche', precio: 25, cantidad: 1 },
    { nombre: 'Manzana', precio: 5, cantidad: 6 },
  ];

  total: number = this.calcularTotal(this.productos);

  calcularTotal(productos: Producto[]) {
    let total = 0;

    for (const producto of productos) {
      total += producto.precio * producto.cantidad;
    }

    return total;
  }
}
