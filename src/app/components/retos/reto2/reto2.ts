import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reto2',
  imports: [FormsModule],
  templateUrl: './reto2.html',
  styleUrl: './reto2.css',
})
export class Reto2 {
  texto: string = '';
  totalVocales: number = 0;

  contarVocales(texto: string) {
    const vocales = 'aeiou';
    let contador = 0;

    for (const letra of texto.toLowerCase()) {
      if (vocales.includes(letra)) {
        contador++;
      }
    }

    this.totalVocales = contador;
    return contador;
  }
}
