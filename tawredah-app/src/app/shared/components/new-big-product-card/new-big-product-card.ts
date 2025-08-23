import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IProduct } from '../../../core/models/product';

@Component({
  selector: 'app-new-big-product-card',
  imports: [CommonModule],
  templateUrl: './new-big-product-card.html',
  styleUrl: './new-big-product-card.scss'
})
export class NewBigProductCard {
  @Input() product: any;
    private router = inject(Router);
    
  goToDetails(product:IProduct){
    this.router.navigate(['/productDetails',product.id]);
    console.log(product);
    
  }

}
