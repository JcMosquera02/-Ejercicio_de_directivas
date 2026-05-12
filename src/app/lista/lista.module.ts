import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListaContainerComponent } from './lista-container/lista-container.component';
import { ListaComponent } from './lista/lista.component';
import { EstadoModule } from '../estado/estado.module';

@NgModule({
  declarations: [
    ListaContainerComponent,
    ListaComponent
  ],
  imports: [
    CommonModule,
    EstadoModule
  ],
  exports: [
    ListaContainerComponent
  ]
})
export class ListaModule { }