import { Component, Input } from '@angular/core';
import { Estado } from '../../lista/lista-container/lista-container.component';

@Component({
  selector: 'app-estado',
  templateUrl: './estado.component.html',
  styleUrls: ['./estado.component.scss']
})
export class EstadoComponent {
  @Input() estado: Estado = 'pendiente';
}