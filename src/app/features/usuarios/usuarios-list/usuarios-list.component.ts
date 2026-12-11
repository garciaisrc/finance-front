import { Component, inject, signal } from '@angular/core';
import { UsuarioRepository } from '../../../core/repositories/usuario.repository';
import { Usuario } from '../../../core/models/usuario.model';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html',
  styleUrl: '../../../shared/table-module.css',
})
export class UsuariosListComponent {
  private usuarioRepository = inject(UsuarioRepository);

  usuarios = signal<Usuario[]>([]);
  cargando = signal(true);

  constructor() {
    this.usuarioRepository.getAll().subscribe({
      next: (usuarios) => {
        this.usuarios.set(usuarios);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }
}
