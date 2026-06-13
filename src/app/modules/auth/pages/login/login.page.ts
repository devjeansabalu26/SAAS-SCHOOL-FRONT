import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { ChangeModeWebComponent } from '../../../../shared/components/change-mode-web/change-mode-web.component';
import { AuthService } from '../../../../core/services/auth.service';
import { StorageService } from '../../../../core/services/storage.service';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [
    ReactiveFormsModule,
    ChangeModeWebComponent,
    CommonModule,
      RouterLink
  ],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss'
})
export class LoginPage {

  loginError = '';

  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    password: [
      '',
      Validators.required
    ]
  });

  constructor(
    private auth: AuthService,
    private storage: StorageService,
    private router: Router,
    private cdr: ChangeDetectorRef

  ) {}

  onThemeChange(theme: 'light' | 'dark'): void {

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    localStorage.setItem(
      'theme',
      theme
    );

  }

  login(): void {

    this.loginError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.auth.login(this.form.getRawValue())
      .subscribe({

        next: (resp: any) => {

          this.storage.set(
            'access_token',
            resp.access_token
          );

          this.storage.set(
            'refresh_token',
            resp.refresh_token
          );

          this.storage.set(
            'user',
            resp.user
          );

          this.router.navigate(['/dashboard']);

        },

        error: (err) => {

          console.error(err);

          const message = err?.error?.message;

          if (Array.isArray(message)) {
            this.loginError = message.join(', ');
          } else {
            this.loginError =
              message ||
              'Correo o contraseña incorrectos.';
          }

        this.cdr.detectChanges();
        }

      });

  }

}