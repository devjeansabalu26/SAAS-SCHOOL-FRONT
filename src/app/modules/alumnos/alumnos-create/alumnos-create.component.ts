import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuariosService } from '../../../core/services/usuarios.service';

@Component({
  standalone: true,
  selector: 'app-alumnos-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './alumnos-create.component.html',
  styleUrls: ['./alumnos-create.component.scss'],
})
export class AlumnosCreateComponent {
  form: FormGroup;
  error = '';
  success = '';

  constructor(private fb: FormBuilder, private usuariosService: UsuariosService, private router: Router) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      tenantId: [''],
    });
  }

  submit() {
    if (!this.form.valid) {
      this.error = 'Completa todos los campos requeridos';
      return;
    }

    this.usuariosService.createUsuario(this.form.value).subscribe({
      next: (usuario) => {
        this.success = 'Usuario creado con éxito';
        this.error = '';
        setTimeout(() => this.router.navigate(['/alumnos']), 1200);
      },
      error: (err) => {
        this.error = err.error?.message || 'No se pudo crear el usuario';
      },
    });
  }
}
