import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Alumno } from '../gestion-alumnos.component';

type ModalMode = 'crear' | 'editar' | 'ver';

@Component({
  selector: 'app-agregar-alumno',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './agregar-alumno.component.html',
  styleUrl: './agregar-alumno.component.scss'
})
export class AgregarAlumnoComponent implements OnChanges {

  @Input() modo: ModalMode = 'crear';

  @Input() alumno: Alumno | null = null;

  @Output() cerrar = new EventEmitter<void>();

  @Output() guardar = new EventEmitter<Alumno>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      id: [null],
      codigo: ['', Validators.required],
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      genero: ['', Validators.required],
      edad: [null, [Validators.required, Validators.min(1)]],
      clase: ['', Validators.required],
      promedio: [0, [Validators.required, Validators.min(0)]],
      faltas: [0, [Validators.required, Validators.min(0)]],
      telefono: [''],
      correo: ['', Validators.email],
      direccion: [''],
      estado: ['Activo', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['alumno'] || changes['modo']) {
      this.configurarFormulario();
    }
  }

  configurarFormulario(): void {
    if (this.alumno) {
      this.form.patchValue(this.alumno);
    } else {
      this.form.reset({
        id: null,
        codigo: '',
        nombres: '',
        apellidos: '',
        genero: '',
        edad: null,
        clase: '',
        promedio: 0,
        faltas: 0,
        telefono: '',
        correo: '',
        direccion: '',
        estado: 'Activo'
      });
    }

    if (this.modo === 'ver') {
      this.form.disable();
    } else {
      this.form.enable();
    }
  }

  get titulo(): string {
    if (this.modo === 'crear') return 'Agregar alumno';
    if (this.modo === 'editar') return 'Editar alumno';
    return 'Detalle del alumno';
  }

  get descripcion(): string {
    if (this.modo === 'crear') {
      return 'Completa los datos para registrar un nuevo alumno.';
    }

    if (this.modo === 'editar') {
      return 'Actualiza los datos del alumno seleccionado.';
    }

    return 'Visualiza la información registrada del alumno.';
  }

  enviar(): void {
    if (this.modo === 'ver') {
      this.cerrar.emit();
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardar.emit(this.form.getRawValue());
  }

  cerrarModal(): void {
    this.cerrar.emit();
  }

  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && control.touched;
  }
}