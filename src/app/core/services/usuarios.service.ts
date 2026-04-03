import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Usuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  constructor(private api: ApiService) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.api.get<Usuario[]>('/usuarios');
  }

  createUsuario(payload: Partial<Usuario> & { password: string }): Observable<Usuario> {
    return this.api.post<Usuario>('/usuarios', payload);
  }
}
