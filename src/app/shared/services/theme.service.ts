import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  theme = signal<ThemeMode>('dark');

  constructor() {
    const savedTheme =
      localStorage.getItem('theme') as ThemeMode;

    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      this.setTheme('dark');
    }
  }

  setTheme(theme: ThemeMode): void {

    this.theme.set(theme);

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    localStorage.setItem('theme', theme);
  }

  toggle(theme: ThemeMode): void {
    this.setTheme(theme);
  }

  setAccentTheme(theme: {
    primary: string;
    secondary: string;
  }) {
    const root = document.documentElement;

    root.style.setProperty(
      '--accent-primary',
      theme.primary
    );
  }
}