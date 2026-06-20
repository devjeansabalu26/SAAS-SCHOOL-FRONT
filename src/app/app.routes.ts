import { Routes } from '@angular/router';
import { LoginPage } from './modules/auth/pages/login/login.page';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { AlumnosCreateComponent } from './modules/alumnos/alumnos-create/alumnos-create.component';
import { AppLayoutComponent } from './core/app-layouts/app-layout.component';
import { RegisterPage } from './modules/auth/pages/register/register.page';
import { ForgotPasswordPage } from './modules/auth/pages/forgot-password/forgot-password.page';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { GestionAlumnosComponent } from './modules/gestion-alumnos/gestion-alumnos.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPage,
    canActivate: [guestGuard]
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
    canActivate: [authGuard],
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
        component: GestionAlumnosComponent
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