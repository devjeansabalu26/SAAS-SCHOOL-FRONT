import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

interface LoginPayload { email: string; password: string; }
interface RegisterPayload { email: string; nombre: string; password: string; tenantId?: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private api: ApiService) {}

  login(data: LoginPayload): Observable<{ access_token: string; expires_in?: string }> {
    return this.api.post('/auth/login', data);
  }

  register(data: RegisterPayload): Observable<any> {
    return this.api.post('/auth/register', data);
  }
}
