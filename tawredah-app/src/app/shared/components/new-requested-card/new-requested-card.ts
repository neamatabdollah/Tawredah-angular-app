import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IProduct } from '../../../core/models/product';

@Component({
  selector: 'app-new-requested-card',
  imports: [],
  templateUrl: './new-requested-card.html',
  styleUrl: './new-requested-card.scss'
})
export class NewRequestedCard {
  @Input() product!: any;

  upvotes = 120;
  upvoteClicked = false;

  constructor(private router: Router) {}

  goToDetails(product: IProduct) {
    this.router.navigate(['/requested-products-details', product.id]);
  }

  upvoteProduct(product: IProduct) {
    this.upvoteClicked = !this.upvoteClicked;
    this.upvotes += this.upvoteClicked ? 1 : -1;
  }

}
