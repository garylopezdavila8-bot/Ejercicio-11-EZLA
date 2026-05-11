import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Mascota {
  id: number;
  nombre: string;
  edad: number;
}

@Component({
  selector: 'app-mascotas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mascotas.html',
  styleUrl: './mascotas.css'
})
export class MascotasComponent {
  // Lista inicial
  mascotas: Mascota[] = [
    { id: 1, nombre: 'Pluto', edad: 20 },
    { id: 2, nombre: 'Mickey', edad: 120 },
    { id: 3, nombre: 'Mark', edad: 20 }
  ];

  mascotaActual: Mascota = { id: 0, nombre: '', edad: 0 };
  editando: boolean = false;

  guardar() {
    if (this.editando) {
      const index = this.mascotas.findIndex(m => m.id === this.mascotaActual.id);
      if (index !== -1) this.mascotas[index] = { ...this.mascotaActual };
    } else {
      const nuevoId = this.mascotas.length > 0 ? Math.max(...this.mascotas.map(m => m.id)) + 1 : 1;
      this.mascotas.push({ ...this.mascotaActual, id: nuevoId });
    }
    this.limpiar();
  }

  editar(m: Mascota) {
    this.mascotaActual = { ...m };
    this.editando = true;
  }

  eliminar(id: number) {
    this.mascotas = this.mascotas.filter(m => m.id !== id);
  }

  limpiar() {
    this.mascotaActual = { id: 0, nombre: '', edad: 0 };
    this.editando = false;
  }
}
