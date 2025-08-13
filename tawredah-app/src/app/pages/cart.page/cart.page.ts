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

  // shipping = 150;

  // Shipping options data
  shippingOptions = [
    {
      id: 'ShipFast',
      name: 'ShipFast Couriers',
      price: 60,
      rating: 4.0,
      time: '1–2 days',
      badge: 'Fastest',
    },
    {
      id: 'EcoShip',
      name: 'EcoShip Logistics',
      price: 50,
      rating: 4.5,
      time: '3–5 days',
      badge: 'Cheapest',
    },
    {
      id: 'SwiftPost',
      name: 'SwiftPost',
      price: 55,
      rating: 3.0,
      time: '2–4 days',
      badge: '',
    },
  ];

  selectedShipping = this.shippingOptions[1];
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
    // this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
    const element = document.getElementById(`cart-item-${itemId}`);
    if (element) {
      element.classList.add('removing'); // add fade-out class
      setTimeout(() => {
        this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
      }, 300);
    }
  }

  get shippingCost(): number {
    return this.cartItems.length > 0 ? this.selectedShipping.price : 0;
  }

  getSubtotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  getTotal(): number {
    // If cart is empty, shipping is 0
    // const subtotal = this.getSubtotal();
    // const shippingCost = subtotal > 0 ? this.shipping : 0;
    // return subtotal + shippingCost;
    return this.getSubtotal() + this.shippingCost;
  }
  onShippingChange(option: any) {
    this.selectedShipping = option;
  }
}
