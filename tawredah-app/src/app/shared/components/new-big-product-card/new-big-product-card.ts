import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-big-product-card',
  imports: [CommonModule],
  templateUrl: './new-big-product-card.html',
  styleUrl: './new-big-product-card.scss'
})
export class NewBigProductCard {
  @Input() product: any;

}
