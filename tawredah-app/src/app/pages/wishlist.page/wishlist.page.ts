import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-wishlist.page',
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ButtonModule,
    NavbarGeneralComponent,
    ProductCardComponent,
  ],
  templateUrl: './wishlist.page.html',
  styleUrl: './wishlist.page.scss',
})
export class WishlistPage {
  wishlistItems: any[] = [];

  ngOnInit(): void {
    // Fetch wishlist from localStorage or API
    const savedWishlist = localStorage.getItem('wishlist');
    this.wishlistItems = savedWishlist
      ? JSON.parse(savedWishlist)
      : [
          {
            id: 1,
            name: 'Premium Office Chair',
            price: 2500,
            image: 'home/Rectangle 211.png',
          },
          {
            id: 2,
            name: 'Ergonomic Desk',
            price: 4000,
            image: 'home/Rectangle 211.png',
          },
          {
            id: 3,
            name: 'Wireless Keyboard & Mouse Set',
            price: 750,
            image: 'home/Rectangle 211.png',
          },
        ];
  }

  addToCart(item: any): void {
    // Add to cart logic
    console.log('Adding to cart:', item);
    // Call CartService here
  }

  removeFromWishlist(itemId: number): void {
    this.wishlistItems = this.wishlistItems.filter(
      (item) => item.id !== itemId
    );
    localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
  }
}
