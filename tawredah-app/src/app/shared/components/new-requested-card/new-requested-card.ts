import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-requested-card',
  imports: [],
  templateUrl: './new-requested-card.html',
  styleUrl: './new-requested-card.scss'
})
export class NewRequestedCard {
    @Input() product: any;
      upvotes= 120;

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
