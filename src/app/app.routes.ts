import { Routes } from '@angular/router';


import { LoginPage } from './modules/auth/pages/login/login.page';

import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { AlumnosListComponent } from './modules/alumnos/alumnos-list/alumnos-list.component';
import { AlumnosCreateComponent } from './modules/alumnos/alumnos-create/alumnos-create.component';
import { AppLayoutComponent } from './core/app-layouts/app-layout.component';
import { RegisterPage } from './modules/auth/pages/register/register.page';
import { ForgotPasswordPage } from './modules/auth/pages/forgot-password/forgot-password.page';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPage
  },
  {
    path: 'register',
    component: RegisterPage
  },
  {
    path: 'register',
    component: RegisterPage
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordPage
  },
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'alumnos',
        component: AlumnosListComponent
      },
      {
        path: 'alumnos/nuevo',
        component: AlumnosCreateComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }

];