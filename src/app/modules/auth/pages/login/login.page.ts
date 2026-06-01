import {Component, inject } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ChangeModeWebComponent } from '../../../../shared/components/change-mode-web/change-mode-web.component';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [ ReactiveFormsModule, RouterLink,ChangeModeWebComponent],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss'
})
export class LoginPage {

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
      '', Validators.required
    ]
  });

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

}