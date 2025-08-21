import { CommonModule } from '@angular/common';
import { Component, effect, inject, input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { RippleModule } from 'primeng/ripple';
import { ProductsStore } from '../../../core/store/products.store';
import { IProduct } from '../../../core/models/product';

@Component({
  selector: 'app-product-card-list',
  imports: [
    CardModule,
    ButtonModule,
    CommonModule,
    ProgressBarModule,
    RippleModule,
  ],
  templateUrl: './product-card-list.html',
  styleUrl: './product-card-list.css',
})
export class ProductCardList {
  productData = input<IProduct>()

  // constructor(){
  //   effect(()=>{
  //     console.log(this.productData());
  //   })
  // }
}
