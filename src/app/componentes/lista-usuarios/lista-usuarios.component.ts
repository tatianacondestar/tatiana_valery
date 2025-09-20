import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../servicios/usuario.service';
import { Usuario, UsuarioCreate } from '../model/usuario.model';

// 🔹 Importar el componente hijo
import { DetalleUsuarioComponent } from '../detalle-usuario/detalle-usuario.component';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, DetalleUsuarioComponent], // 👈 agregado
  templateUrl: './lista-usuarios.component.html',
  styleUrls: ['./lista-usuarios.component.css']
})
export class ListaUsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  usuarioSeleccionado?: Usuario;

  nuevoUsuario: UsuarioCreate = {
    name: '',
    username: '',
    email: ''
  };

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit() {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: (err) => console.error('Error cargando usuarios', err)
    });
  }

  verDetalle(usuario: Usuario) {
    this.usuarioSeleccionado = usuario;
  }

  cerrarModal() {
    this.usuarioSeleccionado = undefined;
  }

  crearUsuario() {
    this.usuarioService.crearUsuario(this.nuevoUsuario).subscribe({
      next: (usuarioCreado) => {
        this.usuarios.push(usuarioCreado);
        this.nuevoUsuario = { name: '', username: '', email: '' };
      },
      error: (err) => console.error('Error creando usuario', err)
    });
  }
}
