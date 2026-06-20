import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { TopbarComponent } from '../../shared/components/topbar/topbar.component';

import { APP_MENU } from '../config/menu.config';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SidebarComponent,
    TopbarComponent
  ],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.scss'
})
export class AppLayoutComponent {

  menu = APP_MENU;

  sidebarOpen = signal(true);

  isMobile = signal(false);

  constructor() {
    this.updateLayoutByScreen();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateLayoutByScreen();
  }

  private updateLayoutByScreen(): void {
    const mobile = window.innerWidth <= 1400;

    this.isMobile.set(mobile);

    if (mobile) {
      this.sidebarOpen.set(false);
      return;
    }

    this.sidebarOpen.set(true);
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(value => !value);
  }

  closeSidebar(): void {
    if (this.isMobile()) {
      this.sidebarOpen.set(false);
    }
  }

}