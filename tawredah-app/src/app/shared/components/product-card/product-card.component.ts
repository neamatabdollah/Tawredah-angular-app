import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-product-card',
  imports: [
    CardModule,
    ButtonModule,
    ButtonModule,
    ProgressBarModule,
    RippleModule,
  ],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css'],
})
export class ProductCardComponent {
  isGroupBuy = false;
  targetQty = 1000;
  currentPercentage = 80;
}
