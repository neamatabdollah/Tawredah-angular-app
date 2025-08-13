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
  ],
  templateUrl: './wishlist.page.html',
  styleUrl: './wishlist.page.scss',
})
export class WishlistPage {
  wishlistItems: any[] = [
    {
      id: 1,
      name: 'Small Shipping Boxes',
      price: 30,
      image: 'https://m.media-amazon.com/images/I/71JH1di0GvL.jpg',
    },
    {
      id: 2,
      name: 'Ceramic Scented Candle Cup',
      price: 150,
      image:
        'https://image.made-in-china.com/2f0j00wuWqcByMiKbS/Creative-Ceramic-Scented-Candle-Cups.jpg',
    },
    {
      id: 3,
      name: 'Flower Candle Cup',
      price: 200,
      image:
        'https://i.pinimg.com/736x/5c/06/a6/5c06a60d96cb578b270fb0b1a9ca37f5.jpg',
    },
    {
      id: 4,
      name: 'Flower Candle Cup',
      price: 200,
      image:
        'https://i.pinimg.com/736x/5c/06/a6/5c06a60d96cb578b270fb0b1a9ca37f5.jpg',
    },
    {
      id: 5,
      name: 'Flower Candle Cup',
      price: 200,
      image:
        'https://i.pinimg.com/736x/5c/06/a6/5c06a60d96cb578b270fb0b1a9ca37f5.jpg',
    },
  ];

  ngOnInit(): void {}

  // addToCart(item: any): void {
  //   // Add to cart logic
  //   console.log('Adding to cart:', item);
  //   // Call CartService here
  // }

  removeFromWishlist(itemId: number): void {
    // this.wishlistItems = this.wishlistItems.filter(
    //   (item) => item.id !== itemId
    // );

    const element = document.getElementById(`wishlist-item-${itemId}`);
    if (element) {
      element.classList.add('removing'); // add fade-out class
      setTimeout(() => {
        this.wishlistItems = this.wishlistItems.filter(
          (item) => item.id !== itemId
        );
      }, 300); // wait for animation to finish before removing
    }

    // localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));

    // If no items left, reset the initialized flag
    // if (this.wishlistItems.length === 0) {
    //   localStorage.removeItem('wishlistInitialized');
    // }
  }
}
