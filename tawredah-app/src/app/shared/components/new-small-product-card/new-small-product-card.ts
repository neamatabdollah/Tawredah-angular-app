import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-small-product-card',
  imports: [CommonModule],
  templateUrl: './new-small-product-card.html',
  styleUrl: './new-small-product-card.scss'
})
export class NewSmallProductCard {
    @Input() product: any;
}
