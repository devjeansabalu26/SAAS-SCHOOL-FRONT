import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-change-mode-web',
  imports: [CommonModule],
  templateUrl: './change-mode-web.component.html',
  styleUrls: ['./change-mode-web.component.scss']
})
export class ChangeModeWebComponent implements OnInit {
  @Input() selectedValue: 'light' | 'dark' = 'light';
  @Output() changeToggle = new EventEmitter<'light' | 'dark'>();
  isDarkMode = false;

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    this.selectedValue = savedTheme || 'dark';
    this.isDarkMode = this.selectedValue === 'dark';
    document.documentElement.setAttribute('data-theme',this.selectedValue);
  }

  toggleMode(): void {
    this.isDarkMode = !this.isDarkMode;
    this.selectedValue = this.isDarkMode ? 'dark' : 'light';
  
    document.documentElement.setAttribute('data-theme', this.selectedValue);
    localStorage.setItem('theme', this.selectedValue);
    
    this.changeToggle.emit(this.selectedValue);
  }
}