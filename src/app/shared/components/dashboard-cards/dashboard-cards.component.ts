import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DashboardCard {

  title: string;

  value: number | string;

  subtitle?: string;

  percentage?: number;

  icon: string;

  color: string;

}

@Component({

  selector: 'app-dashboard-cards',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './dashboard-cards.component.html',

  styleUrls: ['./dashboard-cards.component.scss']

})

export class DashboardCardsComponent {

  @Input()

  cards: DashboardCard[] = [];

}