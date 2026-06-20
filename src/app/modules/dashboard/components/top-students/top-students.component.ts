import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-students.component.html',
  styleUrls: ['./top-students.component.scss']
})
export class TopStudentsComponent {

students = [
  {
    nombre: 'María Fernanda',
    codigo: 'AL-001',
    grado: '5° Primaria',
    promedio: 9.8,
    asistencia: '98%'
  },
  {
    nombre: 'Luis Alejandro',
    codigo: 'AL-002',
    grado: '3° Secundaria',
    promedio: 9.6,
    asistencia: '96%'
  },
  {
    nombre: 'Camila Sofía',
    codigo: 'AL-003',
    grado: '2° Preparatoria',
    promedio: 9.5,
    asistencia: '95%'
  },
  {
    nombre: 'Diego Emmanuel',
    codigo: 'AL-004',
    grado: '6° Primaria',
    promedio: 9.3,
    asistencia: '94%'
  },
  {
    nombre: 'Valentina Isabela',
    codigo: 'AL-005',
    grado: '1° Secundaria',
    promedio: 9.2,
    asistencia: '93%'
  }
];
}