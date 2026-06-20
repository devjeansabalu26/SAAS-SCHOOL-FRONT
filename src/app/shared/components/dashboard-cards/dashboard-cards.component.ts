import {
  Component,
  Input,
  HostListener,
  signal,
  computed
} from '@angular/core';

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

  currentIndex = signal(0);

  cardsPerView = signal(4);

  constructor() {
    this.calculateCardsPerView();
  }

  @HostListener('window:resize')
  calculateCardsPerView() {

    const width = window.innerWidth;

    if (width < 768) {

      this.cardsPerView.set(1);

    } else if (width < 1200) {

      this.cardsPerView.set(2);

    } else if (width < 1600) {

      this.cardsPerView.set(3);

    } else {

      this.cardsPerView.set(4);

    }

  }

  visibleCards = computed(() => {

    const start = this.currentIndex();

    const end = start + this.cardsPerView();

    return this.cards.slice(start, end);

  });

  next() {

    const maxIndex =
      this.cards.length - this.cardsPerView();

    if (this.currentIndex() < maxIndex) {

      this.currentIndex.update(v => v + 1);

    }

  }

  prev() {

    if (this.currentIndex() > 0) {

      this.currentIndex.update(v => v - 1);

    }

  }

}