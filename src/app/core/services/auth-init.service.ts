import { Injectable } from '@angular/core';

import { StorageService } from './storage.service';
import { AuthState } from '../state/auth.state';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class AuthInitService {

  constructor(
    private storage: StorageService,
    private authState: AuthState
  ) {}

  initialize(): void {

    const user = this.storage.getUser<Usuario>();

    if (user) {
        this.authState.setUser(user);
    }
  }
}