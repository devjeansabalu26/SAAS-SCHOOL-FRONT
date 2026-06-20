import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recent-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-activity.component.html',
  styleUrls: ['./recent-activity.component.scss']
})
export class RecentActivityComponent {

activities = [
  {
    icon: 'payments',
    title: 'Nuevo pago recibido de María López',
    subtitle: 'Pago de colegiatura - Mayo 2024',
    time: 'Hace 10 min'
  },
  {
    icon: 'check_circle',
    title: 'Pedro García fue marcado como presente',
    subtitle: 'Asistencia - 2° Secundaria A',
    time: 'Hace 30 min'
  },
  {
    icon: 'edit_square',
    title: 'Nueva evaluación creada: Matemáticas',
    subtitle: '3° Secundaria',
    time: 'Hace 1 hora'
  },
  {
    icon: 'person_add',
    title: 'Ana Martínez se registró en la plataforma',
    subtitle: 'Docente',
    time: 'Hace 2 horas'
  },
  {
    icon: 'description',
    title: 'Reporte mensual generado',
    subtitle: 'Mayo 2024',
    time: 'Hace 3 horas'
  }
];
}