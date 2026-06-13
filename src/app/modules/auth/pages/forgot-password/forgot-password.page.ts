import { ChangeDetectorRef, Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ChangeModeWebComponent } from '../../../../shared/components/change-mode-web/change-mode-web.component';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  standalone: true,
  selector: 'app-forgot-password-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    ChangeModeWebComponent
  ],
  templateUrl: './forgot-password.page.html',
  styleUrl: './forgot-password.page.scss'
})
export class ForgotPasswordPage {

  private fb = inject(FormBuilder);

  loading = false;
  step=1;
  success = '';

  error = '';

  form=this.fb.group({

    email:[

      '',

      [

        Validators.required,

        Validators.email

      ]

    ],

    code:[''],

    password:[''],

    confirmPassword:['']

  });

  constructor(

    private auth: AuthService,

    private cdr: ChangeDetectorRef

  ) {}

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

  submit(){

    this.success='';

    this.error='';

    if(this.step===1){

      this.sendCode();

      return;

    }

    if(this.step===2){

      this.verifyCode();

      return;

    }

    this.resetPassword();

  }


  sendCode(){

    this.loading=true;

    this.auth
    .forgotPassword({

      email:this.form.value.email

    })
    .subscribe({

      next:(resp:any)=>{

        this.loading=false;

        this.success=resp.message;

        this.step=2;

        this.cdr.detectChanges();

      },

      error:(err)=>{

        this.loading=false;

        this.error=

        err?.error?.message||

        'Ocurrió un error';

        this.cdr.detectChanges();

      }

    });

  }

  verifyCode(){

    this.loading=true;

    this.auth
    .verifyCode({

      email:this.form.value.email,

      code:this.form.value.code

    })
    .subscribe({

      next:(resp:any)=>{

        this.loading=false;

        this.success=resp.message;

        this.step=3;

        this.cdr.detectChanges();

      },

      error:(err)=>{

        this.loading=false;

        this.error=

        err?.error?.message||

        'Código incorrecto';

        this.cdr.detectChanges();

      }

    });

  }

  resetPassword(){

    this.loading=true;

    this.auth
    .resetPassword({

      email:this.form.value.email,

      code:this.form.value.code,

      password:this.form.value.password,

      confirmPassword:this.form.value.confirmPassword

    })
    .subscribe({

      next:(resp:any)=>{

        this.loading=false;

        this.success=resp.message;

        this.error='';

        this.step=4;

        this.cdr.detectChanges();

      },

      error:(err)=>{

        this.loading=false;

        this.error=

        err?.error?.message||

        'No fue posible actualizar la contraseña';

        this.cdr.detectChanges();

      }

    });

  }

}