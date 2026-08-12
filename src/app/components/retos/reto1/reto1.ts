import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reto1',
  imports: [FormsModule],
  templateUrl: './reto1.html',
  styleUrl: './reto1.css',
})
export class Reto1 {
  edad: number = 0;
  mensaje: string = '';

  clasificarEdad(edad: number) {
    if (edad < 0) {
      this.mensaje = 'Edad invalida';
    } else if (edad <= 12) {
      this.mensaje = 'Eres menor';
    } else if (edad <= 17) {
      this.mensaje = 'Eres adolescente';
    } else if (edad <= 64) {
      this.mensaje = 'Eres adulto';
    } else {
      this.mensaje = 'Eres adulto mayor';
    }
  }
}
