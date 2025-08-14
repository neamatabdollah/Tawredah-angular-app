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

  testData = [
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Avery',
      name: 'Neamat A., Grocery Store Owner',
      rate: '5.0',
      review:
        'Tawredah has completely changed how we stock our store. The prices are great, delivery is always on time, and the ordering process is super easy. Highly recommend it for any business owner.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Felix',
      name: 'Dareen D., Café Owner',
      rate: '4.8',
      review:
        'Ordering through Tawredah is so convenient. I can find all my supplies in one place, and the delivery team is always professional and on time.',
    },
    {
      img: 'https://api.dicebear.com/9.x/open-peeps/svg?seed=Adrian',
      name: 'Moustafa Kh., Restaurant Manager',
      rate: '5.0',
      review:
        'We’ve been using Tawredah for months now. Prices are competitive, and the bulk deals help us cut costs without compromising quality.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Aneka',
      name: 'Ahmed G., Boutique Owner',
      rate: '4.9',
      review:
        'Even though my store is small, Tawredah treats me like a priority. The platform is easy to use and the support team is always responsive.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Brian',
      name: 'Mohamed A., Supermarket Owner',
      rate: '5.0',
      review:
        'Tawredah’s variety and reliability have made a huge difference for my business. I can restock quickly and focus more on my customers.',
    },
    {
      img: 'https://api.dicebear.com/9.x/big-smile/svg?seed=Felix',
      name: 'Eiman H., Bakery Owner',
      rate: '4.7',
      review:
        'The freshness of the products is outstanding. I trust Tawredah to deliver exactly what I need for my daily baking schedule.',
    },
  ];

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
