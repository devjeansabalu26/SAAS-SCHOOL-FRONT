import { Component, EventEmitter, inject, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { StorageService } from '../../../core/services/storage.service';
import { AuthState } from '../../../core/state/auth.state';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  private router = inject(Router);
  private storage = inject(StorageService);
  private authState = inject(AuthState);

  user = {
    name: 'Priscilla',
    company: 'Colegio San Martín'
  };

  logout(): void {

    this.storage.clear();

    this.authState.clear();

    this.router.navigate(['/login']);

  }

}