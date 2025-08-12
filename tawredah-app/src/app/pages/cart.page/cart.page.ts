import { Component } from '@angular/core';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart.page',
  imports: [
    NavbarGeneralComponent,
    CommonModule,
    FormsModule,
    ButtonModule,
    RouterLink,
  ],
  templateUrl: './cart.page.html',
  styleUrl: './cart.page.scss',
})
export class CartPage {
  cartItems = [
    {
      id: 1,
      name: 'Small Shipping Boxes',
      price: 30,
      quantity: 1,
      image: 'https://m.media-amazon.com/images/I/71JH1di0GvL.jpg',
    },
    {
      id: 2,
      name: 'Ceramic Scented Candle Cup',
      price: 150,
      quantity: 2,
      image:
        'https://image.made-in-china.com/2f0j00wuWqcByMiKbS/Creative-Ceramic-Scented-Candle-Cups.jpg',
    },
    {
      id: 3,
      name: 'Flower Candle Cup',
      price: 200,
      quantity: 2,
      image:
        'https://i.pinimg.com/736x/5c/06/a6/5c06a60d96cb578b270fb0b1a9ca37f5.jpg',
    },
  ];

  shipping = 150;

  ngOnInit(): void {}

  increaseQuantity(item: any): void {
    item.quantity++;
  }

  decreaseQuantity(item: any): void {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }

  removeFromCart(itemId: number): void {
    this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
  }

  get shippingCost(): number {
    return this.cartItems.length > 0 ? 150 : 0;
  }

  getSubtotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  getTotal(): number {
    // If cart is empty, shipping is 0
    const subtotal = this.getSubtotal();
    const shippingCost = subtotal > 0 ? this.shipping : 0;
    return subtotal + shippingCost;
  }
}
