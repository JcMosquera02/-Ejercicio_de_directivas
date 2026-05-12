import { Component } from '@angular/core';

export type Estado = 'pendiente' | 'cargando' | 'exito';

@Component({
  selector: 'app-lista-container',
  templateUrl: './lista-container.component.html',
  styleUrls: ['./lista-container.component.scss']
})
export class ListaContainerComponent {

  estado: Estado = 'pendiente';
  items: string[] = [];

  get hayCargados(): boolean {
    return this.items.length > 0;
  }

  get textoBoton(): string {
    return this.hayCargados ? 'Borrar' : 'Cargar';
  }

  manejarBoton(): void {
    if (this.hayCargados) {
      this.borrar();
    } else {
      this.cargar();
    }
  }

  private cargar(): void {
    this.estado = 'cargando';
    setTimeout(() => {
      this.items = ['comer', 'jugar', 'descansar', 'estudiar'];
      this.estado = 'exito';
    }, 2000);
  }

  private borrar(): void {
    this.items = [];
    this.estado = 'pendiente';
  }
}