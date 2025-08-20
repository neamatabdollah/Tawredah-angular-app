import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CartService } from '../../shared/services/cart-service';
import { ToastModule } from 'primeng/toast';
// import { MessageService } from 'primeng/api';
@Component({
  selector: 'app-checkout.page',
  imports: [CommonModule, FormsModule, ButtonModule, ToastModule],
  templateUrl: './checkout.page.html',
  styleUrl: './checkout.page.scss',
})
export class CheckoutPage {
  cartItems: any[] = [];
  shippingPrice: number = 0;
  totalPrice: number = 0;

  // Shipping details
  shippingDetails = {
    name: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  };

  // Payment details
  paymentMethod = 'cod';
  paymentDetails = {
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  };

  constructor(
    private cartService: CartService // private messageService: MessageService
  ) {}

  ngOnInit(): void {
    // Subscribe to cart items
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
      this.calculateTotal();
    });

    // Subscribe to shipping price
    this.cartService.shippingPrice$.subscribe((price) => {
      this.shippingPrice = price;
      this.calculateTotal();
    });
  }

  /** Calculate discounted unit price */
  private getDiscountedUnitPrice(item: any): number {
    const selectedTier = item.price.discountTiers[item.selectedTierIndex];
    const unitPrice = item.price.unit;
    return unitPrice - (unitPrice * selectedTier.percent) / 100;
  }

  /** Calculate subtotal using discount tiers */
  getSubtotal(): number {
    return this.cartItems.reduce((sum, item) => {
      const selectedTier = item.price.discountTiers[item.selectedTierIndex];
      const discountedUnitPrice = this.getDiscountedUnitPrice(item);
      return sum + selectedTier.minQty * discountedUnitPrice;
    }, 0);
  }

  /** Total = subtotal + shipping */
  getTotal(): number {
    return this.getSubtotal() + this.shippingPrice;
  }

  private calculateTotal() {
    this.totalPrice = this.getTotal();
  }

  placeOrder() {
    console.log('Order placed:', {
      shippingDetails: this.shippingDetails,
      paymentMethod: this.paymentMethod,
      paymentDetails: this.paymentDetails,
      cartItems: this.cartItems,
      total: this.getTotal(),
    });

    alert('✅ Your order has been placed successfully!');
    this.cartService.clearCart();
    // this.messageService.add({
    //   severity: 'success',
    //   summary: 'Order Placed',
    //   detail: '✅ Your order has been placed successfully!',
    // });

    // this.cartService.clearCart();
  }
}
