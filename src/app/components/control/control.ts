import { Component } from '@angular/core';
import { Reto1 } from '../retos/reto1/reto1';
import { Reto2 } from '../retos/reto2/reto2';
import { Reto3 } from '../retos/reto3/reto3';
import { Reto4 } from '../retos/reto4/reto4';
import { Reto5 } from '../retos/reto5/reto5';

@Component({
  selector: 'app-control',
  imports: [Reto1, Reto2, Reto3, Reto4, Reto5],
  templateUrl: './control.html',
  styleUrl: './control.css',
})
export class Control {
  reto: number = 1;

  CambioReto(retoEvent: number) {
    if (retoEvent >= 1 && retoEvent <= 5) {
      this.reto = retoEvent;
    }
  }
}
