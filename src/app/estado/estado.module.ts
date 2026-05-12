import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstadoComponent } from './estado/estado.component';

@NgModule({
  declarations: [
    EstadoComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    EstadoComponent
  ]
})
export class EstadoModule { }