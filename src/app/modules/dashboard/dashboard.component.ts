import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Usuario } from '../../core/models/usuario.model';
import { UsuariosService } from '../../core/services/usuarios.service';
import { DashboardCardsComponent } from "../../shared/components/dashboard-cards/dashboard-cards.component";

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, DashboardCardsComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  usuarios: Usuario[] = [];
  cards=[

  {

  title:'Alumnos',

  value:'15,240',

  percentage:12,

  icon:'groups',

  color:'#6C63FF'

  },

  {

  title:'Docentes',

  value:'856',

  percentage:8,

  icon:'person',

  color:'#00B894'

  },

  {

  title:'Padres',

  value:'11,845',

  percentage:15,

  icon:'diversity_3',

  color:'#F39C12'

  },

  {

  title:'Ingresos',

  value:'S/ 58,430',

  percentage:18,

  icon:'payments',

  color:'#E84393'

  }

  ];

  constructor(private usuariosService: UsuariosService) {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: () => (this.usuarios = []),
    });
  }
}
