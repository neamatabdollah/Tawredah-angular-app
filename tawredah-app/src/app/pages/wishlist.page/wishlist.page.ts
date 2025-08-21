import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { LoginStore } from '../../core/store/login.store';
import { ProductsService } from '../../core/services/products';
import { IProduct } from '../../core/models/product';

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

  removeFromWishlist(itemId: string): void {
    const element = document.getElementById(`wishlist-item-${itemId}`);
    if (element) {
      element.classList.add('removing');
      setTimeout(() => {
        this.wishlistItems = this.wishlistItems.filter(item => item.id !== itemId);
      }, 300);
    }
  }
}
