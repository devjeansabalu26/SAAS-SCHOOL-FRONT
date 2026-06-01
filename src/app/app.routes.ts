import { Routes } from '@angular/router';

import { AlumnosListComponent } from './modules/alumnos/alumnos-list/alumnos-list.component';
import { AlumnosCreateComponent } from './modules/alumnos/alumnos-create/alumnos-create.component';
import { LoginComponent } from './modules/auth/login/login.component';
import { RegisterComponent } from './modules/auth/register/register.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { LoginPage } from './modules/auth/pages/login/login.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'alumnos', component: AlumnosListComponent },
  { path: 'alumnos/nuevo', component: AlumnosCreateComponent },
  { path: '**', redirectTo: 'dashboard' },
];
