import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { UsuariosService } from '../../../core/services/usuarios.service';
import { Usuario } from '../../../core/models/usuario.model';

@Component({
  standalone: true,
  selector: 'app-alumnos-list',
  imports: [CommonModule],
  templateUrl: './alumnos-list.component.html',
  styleUrls: ['./alumnos-list.component.scss'],
})
export class AlumnosListComponent {
  alumnos: Usuario[] = [];
  error = '';

  constructor(private usuariosService: UsuariosService) {
    this.usuariosService.getUsuarios().subscribe({
      next: (users) => (this.alumnos = users),
      error: (err) => {
        this.error = err.message || 'Fallo en la carga';
      },
    });
  }
}
