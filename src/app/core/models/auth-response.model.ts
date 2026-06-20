import { Usuario } from './usuario.model';

export interface AuthResponse {
  access_token: string;
  expires_in: string;
  refresh_token: string;
  refresh_expires_in: string;
  user: Usuario;
}