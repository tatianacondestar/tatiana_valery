import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Usuario } from '../model/usuario.model';

@Component({
  selector: 'app-detalle-usuario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle-usuario.component.html',
  styleUrls: ['./detalle-usuario.component.css']
})
export class DetalleUsuarioComponent {
  @Input() usuario: Usuario | null = null;
  @Output() cerrarDetalle = new EventEmitter<void>();

  cerrar() {
    this.cerrarDetalle.emit(); // Avisa al padre que cierre el modal/tarjeta
  }
}
