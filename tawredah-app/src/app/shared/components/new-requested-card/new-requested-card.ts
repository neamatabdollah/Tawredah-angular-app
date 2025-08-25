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
    @Input() product: any;
    upvotes= 120;

    private router =inject(Router);
    goToDetails(product:IProduct){
      this.router.navigate(['/productDetails',product.id])
    }
      upvoteClicked = false;
  upvoteProduct(product: any) {
    if (this.upvoteClicked) {
      product.upvotes -= 1;
      this.upvoteClicked = false;
      return;
    }
    product.upvotes += 1;
    this.upvoteClicked = true;
  }

}
