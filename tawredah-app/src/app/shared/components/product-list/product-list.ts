import { Component, signal, Input } from '@angular/core';
import { ProductCardList } from '../product-card-list/product-card-list';
import { PaginatorModule } from 'primeng/paginator';
import { CommonModule } from '@angular/common';
import { PromoBannerComponent } from '../promo-banner/promo-banner';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
  imports: [
    ProductCardList,
    PaginatorModule,
    CommonModule,
    PromoBannerComponent,
  ],
})
export class ProductListComponent {
  @Input() showHeader = true;
  @Input() showPromoBanner = true;

  totalCards = 36;
  rowsPerPage = 16;
  currentPage = signal(0);
  first = signal(0);

  sortOptions = [
    { label: 'Price: Low to High', value: 'low-high' },
    { label: 'Price: High to Low', value: 'high-low' },
    { label: 'Rating', value: 'rating' },
    { label: 'Newest', value: 'newest' },
  ];

  get visibleCards() {
    const start = this.currentPage() * this.rowsPerPage;
    const end = start + this.rowsPerPage;
    return Array.from({ length: this.totalCards }).slice(start, end);
  }

  onPageChange(event: any) {
    this.currentPage.set(event.page);
    this.first.set(event.first);
  }
}
