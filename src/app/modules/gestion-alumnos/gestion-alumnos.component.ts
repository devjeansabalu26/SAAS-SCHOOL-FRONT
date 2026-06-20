import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AgregarAlumnoComponent } from './agregar-alumno/agregar-alumno.component';

export interface Alumno {
  id: number;
  codigo: string;
  nombres: string;
  apellidos: string;
  genero: string;
  edad: number;
  clase: string;
  promedio: number;
  faltas: number;
  telefono?: string;
  correo?: string;
  direccion?: string;
  estado: 'Activo' | 'Inactivo';
}

type ModalMode = 'crear' | 'editar' | 'ver';

@Component({
  selector: 'app-gestion-alumnos',
  standalone: true,
  imports: [
    CommonModule,
    AgregarAlumnoComponent
  ],
  templateUrl: './gestion-alumnos.component.html',
  styleUrl: './gestion-alumnos.component.scss'
})
export class GestionAlumnosComponent {

  alumnos: Alumno[] = [
    {
      id: 1,
      codigo: '447',
      nombres: 'Robert',
      apellidos: 'Fox',
      genero: 'Masculino',
      edad: 17,
      clase: '1A',
      promedio: 9.3,
      faltas: 0,
      telefono: '987654321',
      correo: 'robert@email.com',
      direccion: 'Av. Principal 123',
      estado: 'Activo'
    },
    {
      id: 2,
      codigo: '877',
      nombres: 'Marvin',
      apellidos: 'McKinney',
      genero: 'Masculino',
      edad: 16,
      clase: '1B',
      promedio: 8.7,
      faltas: 0,
      telefono: '956784123',
      correo: 'marvin@email.com',
      direccion: 'Calle Los Olivos 456',
      estado: 'Activo'
    },
    {
      id: 3,
      codigo: '556',
      nombres: 'Darrell',
      apellidos: 'Steward',
      genero: 'Femenino',
      edad: 10,
      clase: '4C',
      promedio: 8.6,
      faltas: 6,
      telefono: '912345678',
      correo: 'darrell@email.com',
      direccion: 'Jr. Lima 789',
      estado: 'Activo'
    }
  ];

  mostrarModal = false;

  modoModal: ModalMode = 'crear';

  alumnoSeleccionado: Alumno | null = null;

  menuAbiertoId: number | null = null;

  abrirCrear(): void {
    this.modoModal = 'crear';
    this.alumnoSeleccionado = null;
    this.mostrarModal = true;
    this.menuAbiertoId = null;
  }

  abrirEditar(alumno: Alumno): void {
    this.modoModal = 'editar';
    this.alumnoSeleccionado = { ...alumno };
    this.mostrarModal = true;
    this.menuAbiertoId = null;
  }

  abrirVer(alumno: Alumno): void {
    this.modoModal = 'ver';
    this.alumnoSeleccionado = { ...alumno };
    this.mostrarModal = true;
    this.menuAbiertoId = null;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.alumnoSeleccionado = null;
  }

  guardarAlumno(alumno: Alumno): void {
    if (this.modoModal === 'crear') {
      const nuevoAlumno: Alumno = {
        ...alumno,
        id: Date.now()
      };

      this.alumnos = [
        nuevoAlumno,
        ...this.alumnos
      ];
    }

    if (this.modoModal === 'editar') {
      this.alumnos = this.alumnos.map(item =>
        item.id === alumno.id ? alumno : item
      );
    }

    this.cerrarModal();
  }

  eliminarAlumno(alumno: Alumno): void {
    this.alumnos = this.alumnos.filter(item => item.id !== alumno.id);
    this.menuAbiertoId = null;
  }

  toggleMenu(id: number): void {
    this.menuAbiertoId = this.menuAbiertoId === id ? null : id;
  }

  trackByAlumnoId(index: number, alumno: Alumno): number {
    return alumno.id;
  }
}