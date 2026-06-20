import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private readonly ACCESS_TOKEN = 'access_token';
  private readonly REFRESH_TOKEN = 'refresh_token';
  private readonly USER = 'user';

  setAccessToken(token: string): void {
    localStorage.setItem(
      this.ACCESS_TOKEN,
      token
    );
  }

  getAccessToken(): string | null {
    return localStorage.getItem(
      this.ACCESS_TOKEN
    );
  }

  setRefreshToken(token: string): void {
    localStorage.setItem(
      this.REFRESH_TOKEN,
      token
    );
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(
      this.REFRESH_TOKEN
    );
  }

  setUser(user: any): void {
    localStorage.setItem(
      this.USER,
      JSON.stringify(user)
    );
  }
  getUser<T>(): T | null {

    const user = localStorage.getItem('user');

    if (!user || user === 'undefined') {
      return null;
    }

    try {
      return JSON.parse(user);
    } catch {
      return null;
    }

  }
  clear(): void {

    localStorage.clear();
    sessionStorage.clear();

  }
}