import { Component, inject, OnInit } from '@angular/core';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';
import { Counter } from '../../core/services/counter';
import { CommonModule } from '@angular/common';
import { AnimateOnScroll } from 'primeng/animateonscroll';
import { MultiSelectModule } from 'primeng/multiselect';
import { FormsModule } from '@angular/forms';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { ButtonModule } from 'primeng/button';
import { RequestedCardComponent } from '../../shared/components/requested-card-component/requested-card-component';
import { FooterComponent } from '../../shared/components/footer-component/footer-component';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'app-requested-products.page',
  imports: [
    CommonModule,
    MultiSelectModule,
    FormsModule,
    InputGroupModule,
    InputGroupAddonModule,
    ButtonModule,
    RequestedCardComponent,
    FooterComponent,
    PaginatorModule,
  ],
  templateUrl: './requested-product.page.html',
  styleUrl: './requested-product.page.css',
})
export class RequestedProductsPage implements OnInit {
  // counter
  productsMade = 0;
  productsWaiting = 0;
  factoriesHelping = 0;

  // categories dropdown
  category!: string[];
  selectedCategories!: string[];

  // Sort dropdown
  sortOptions!: string[];
  sortChosen!: string[];

  // Products card
  items = [1, 2, 3, 4, 5, 6, 7, 8];
  private numberCounter = inject(Counter);

  ngOnInit() {
    // Initialize the counter values with animation
    this.numberCounter.animateNumberSmooth(
      (value) => (this.productsMade = value),
      100,
      1500
    );
    this.numberCounter.animateNumberSmooth(
      (value) => (this.productsWaiting = value),
      500,
      2000
    );
    this.numberCounter.animateNumberSmooth(
      (value) => (this.factoriesHelping = value),
      20,
      2500
    );
    // Initialize the categories
    this.category = ['Packging', 'Glass', 'Plastics', 'Raw Materials'];
    // Initialize Sort
    this.sortOptions = [
      'Trending',
      'Upvotes: high to low',
      'Upvotes: low to high',
      'Most recent',
      'Oldest',
      'In production',
    ];
  }
  // Paginator
  // Initialize paginator state
  first: number = 0;
  rows: number = 10;

  onPageChange(event: PaginatorState) {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? 10;
  }
}
