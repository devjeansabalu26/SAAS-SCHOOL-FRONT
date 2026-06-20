import {
  Injectable,
  computed,
  signal
} from '@angular/core';

import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class AuthState {

  private readonly _user =
    signal<Usuario | null>(null);

  readonly user =
    this._user.asReadonly();

  readonly isAuthenticated =
    computed(() => !!this._user());

  setUser(user: Usuario): void {
    this._user.set(user);
  }

  clear(): void {
    this._user.set(null);
  }
}