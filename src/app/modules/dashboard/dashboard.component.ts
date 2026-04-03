import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Usuario } from '../../core/models/usuario.model';
import { UsuariosService } from '../../core/services/usuarios.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  usuarios: Usuario[] = [];

  constructor(private usuariosService: UsuariosService) {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: () => (this.usuarios = []),
    });
  }
}
