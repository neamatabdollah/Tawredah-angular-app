import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-testimoinals-component',
  imports: [CommonModule],
  templateUrl: './testimoinals-component.html',
  styleUrl: './testimoinals-component.scss',
})
export class TestimoinalsComponent implements AfterViewInit {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  ngAfterViewInit() {
    this.scrollContainer.nativeElement.addEventListener(
      'scroll',
      this.onScroll.bind(this)
    );
    this.onScroll(); // initialize focus
  }

  scrollLeft() {
    this.scrollContainer.nativeElement.scrollBy({
      left: -300,
      behavior: 'smooth',
    });
  }

  scrollRight() {
    this.scrollContainer.nativeElement.scrollBy({
      left: 300,
      behavior: 'smooth',
    });
  }
  // onScroll() {
  //   const cards =
  //     this.scrollContainer.nativeElement.querySelectorAll('.testimonial-card');
  //   const containerRect =
  //     this.scrollContainer.nativeElement.getBoundingClientRect();

  //   cards.forEach((card: HTMLElement) => {
  //     const cardRect = card.getBoundingClientRect();
  //     const cardCenter = cardRect.left + cardRect.width / 2;
  //     const containerCenter = containerRect.left + containerRect.width / 2;
  //     const distance = Math.abs(containerCenter - cardCenter);

  //     if (distance < cardRect.width / 2) {
  //       card.classList.add('active');
  //     } else {
  //       card.classList.remove('active');
  //     }
  //   });
  // }

  onScroll() {
    const cards = this.scrollContainer.nativeElement.querySelectorAll(
      '.testimonial-card'
    ) as NodeListOf<HTMLElement>;
    const containerRect =
      this.scrollContainer.nativeElement.getBoundingClientRect();

    let closestCard: HTMLElement | null = null;
    let minDistance = Infinity;

    cards.forEach((card: HTMLElement) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const containerCenter = containerRect.left + containerRect.width / 2;
      const distance = Math.abs(containerCenter - cardCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestCard = card;
      }
    });

    // Apply active only to the closest card
    cards.forEach((card: HTMLElement) => {
      card.classList.remove('active');
    });

    if (closestCard) {
      (closestCard as HTMLElement).classList.add('active');
    }
  }
}
