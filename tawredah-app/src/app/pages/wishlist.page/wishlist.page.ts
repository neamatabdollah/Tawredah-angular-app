import { CommonModule } from '@angular/common';

import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { LoginStore } from '../../core/store/login.store';
import { ProductsService } from '../../core/services/products';
import { IProduct } from '../../core/models/product';
import { ProductsStore } from '../../core/store/products.store';

@Component({
  selector: 'app-wishlist.page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ButtonModule,
  ],

  templateUrl: './wishlist.page.html',
  styleUrl: './wishlist.page.scss',
})
export class WishlistPage {
  private loginStore = inject(LoginStore);
  private productService = inject(ProductsService);

  wishlistItems: IProduct[] = [];

  async ngOnInit(): Promise<void> {
    const wishList = this.loginStore.loggedAccount()?.wishListProducts;
    console.log('Wish List IDs:', wishList);

    if (wishList && wishList.length > 0) {
      const promises = wishList.map(id => this.productService.getProductsByIds(id));
      const items = await Promise.all(promises);
      console.log(items);
      
      this.wishlistItems = items.filter(item => item !== null) as IProduct[];
      console.log('Wishlist Items:', this.wishlistItems);
    }
  }

  private _productsStore = inject(ProductsStore);

  products = signal<IProduct[]>([]);


  constructor() {
    effect(() => {
      let storeProduct = this._productsStore.products();
      if (storeProduct) {
        this.products.set(storeProduct);
      }
      console.log(this.products());
    });
  }

  getPriceRange(item: any): { min: number; max: number } {
    const unitPrice = item.price.unit;

    const prices = item.price.discountTiers.map((tier: any) => {
      const discountedUnitPrice = unitPrice - (unitPrice * tier.percent) / 100;
      return tier.minQty * discountedUnitPrice;
    });

    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return { min, max };
  }

  // navigate to product details page
  private router = inject(Router);

  goToDetails(product: IProduct) {
    this.router.navigate(['/productDetails', product.id]);
    console.log(product);
  }

  removeFromWishlist(item: IProduct) {

  }
}
