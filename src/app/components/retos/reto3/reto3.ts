import { Component } from '@angular/core';

@Component({
  selector: 'app-reto3',
  imports: [],
  templateUrl: './reto3.html',
  styleUrl: './reto3.css',
})
export class Reto3 {
  numeros: number[] = [1, 5, 2];
  mayor: number | null = this.obtenerMayor(this.numeros);

  obtenerMayor(numeros: number[]) {
    if (numeros.length === 0) {
      return null;
    }

    let mayor = numeros[0];

    for (let i = 1; i < numeros.length; i++) {
      if (numeros[i] > mayor) {
        mayor = numeros[i];
      }
    }

    return mayor;
  }
}
