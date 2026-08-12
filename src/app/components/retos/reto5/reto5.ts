import { Component } from '@angular/core';

type Tarea = {
  id: number;
  titulo: string;
  completada: boolean;
};

@Component({
  selector: 'app-reto5',
  imports: [],
  templateUrl: './reto5.html',
  styleUrl: './reto5.css',
})
export class Reto5 {
  tareas: Tarea[] = [
    { id: 1, titulo: 'Estudiar Angular', completada: false },
    { id: 2, titulo: 'Practicar componentes', completada: true },
    { id: 3, titulo: 'Repasar TypeScript', completada: false },
  ];

  pendientes: Tarea[] = this.obtenerPendientes(this.tareas);

  obtenerPendientes(tareas: Tarea[]) {
    return tareas.filter((tarea) => !tarea.completada);
  }
}
