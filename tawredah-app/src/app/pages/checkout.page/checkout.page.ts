import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';

@Component({
  selector: 'app-checkout.page',
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    NavbarGeneralComponent,
  ],
  templateUrl: './checkout.page.html',
  styleUrl: './checkout.page.scss',
})
export class CheckoutPage {
  // Simulated cart data (could come from CartService)
  cartTotal = 500;
  shippingCost = 50;

  // Form model
  shippingDetails = {
    name: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  };

  paymentMethod = 'cod'; // 'cod' or 'card'
  paymentDetails = {
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  };

  placeOrder() {
    console.log('Order placed:', {
      shippingDetails: this.shippingDetails,
      paymentMethod: this.paymentMethod,
      paymentDetails: this.paymentDetails,
      total: this.cartTotal + this.shippingCost,
    });
    alert('✅ Your order has been placed successfully!');
  }

  getTotal(): number {
    return this.cartTotal + this.shippingCost;
  }
}
