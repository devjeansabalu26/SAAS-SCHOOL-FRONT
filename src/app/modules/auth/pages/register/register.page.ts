import { ChangeDetectorRef, Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../../core/services/auth.service';
import { ChangeModeWebComponent } from '../../../../shared/components/change-mode-web/change-mode-web.component';

@Component({
  standalone: true,
  selector: 'app-register-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    ChangeModeWebComponent
  ],
  templateUrl: './register.page.html',
  styleUrl: './register.page.scss'
})
export class RegisterPage {

  private fb = inject(FormBuilder);

  loading=false;

  error='';

  success='';

  form=this.fb.group({

    nombre:[
      '',
      Validators.required
    ],

    email:[
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password:[
      '',
      [
        Validators.required,
        Validators.minLength(8)
      ]
    ],

    confirmPassword:[
      '',
      Validators.required
    ]

  });

  constructor(

    private auth:AuthService,
    private router:Router,
    private cdr:ChangeDetectorRef

  ){}

  onThemeChange(theme:'light'|'dark'){

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    localStorage.setItem(
      'theme',
      theme
    );

  }

  register(){

    this.error='';
    this.success='';

    if(this.form.invalid){

      this.form.markAllAsTouched();
      return;

    }

    if(
      this.form.value.password !==
      this.form.value.confirmPassword
    ){

      this.error='Las contraseñas no coinciden';
      return;

    }

    this.loading=true;

    this.auth.register({

      nombre:this.form.value.nombre,
      email:this.form.value.email,
      password:this.form.value.password

    }).subscribe({

      next:()=>{

        this.loading=false;

        this.success='Cuenta creada correctamente';

        this.cdr.detectChanges();

        setTimeout(()=>{

          this.router.navigate(['/login']);

        },1500);

      },

      error:(err)=>{

        this.loading=false;

        this.error=
        err?.error?.message ||
        'No fue posible registrar la cuenta';

        this.cdr.detectChanges();

      }

    });

  }

}