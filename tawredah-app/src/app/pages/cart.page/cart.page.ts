import { IProduct } from './../../core/models/product';
import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { CartService } from '../../shared/services/cart-service';
import { ProductsStore } from '../../core/store/products.store';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
@Component({
  selector: 'app-cart.page',
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    RouterLink,
    ConfirmDialogModule,
  ],
  providers: [ConfirmationService],
  templateUrl: './cart.page.html',
  styleUrl: './cart.page.scss',
})
export class CartPage {
  private _productsStore = inject(ProductsStore);
  products = signal<IProduct[]>([]);
  cartItems = [
    {
      id: 'fxEf5ru2UJIu8cqEowtU',
      name: 'Bamboo jar',
      price: {
        currency: 'EGP',
        discountTiers: [
          {
            minQty: 250,
            percent: 5,
          },
          {
            minQty: 500,
            percent: 10,
          },
          {
            minQty: 1250,
            percent: 15,
          },
        ],
        unit: 12.5,
      },
      imageUrl: [
        'https://plus.unsplash.com/premium_photo-1661574818276-b71ad88fbd9c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      ],
      supplier: {
        id: 'supp-5006',
        name: 'Supplier 7',
        rating: 4,
      },
      selectedTierIndex: 0,
    },
    {
      id: 'LaGqOE1YAPHmmjHyNL69',
      name: 'Bead Assortment Kit',
      price: {
        currency: 'EGP',
        discountTiers: [
          {
            minQty: 100,
            percent: 5,
          },
          {
            minQty: 300,
            percent: 10,
          },
          {
            minQty: 500,
            percent: 15,
          },
        ],
        unit: 12.5,
      },
      imageUrl: [
        'https://images.unsplash.com/photo-1633060395373-75fdc9d1a734?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      ],
      supplier: {
        id: 'supp-8051',
        name: 'Supplier 51',
        rating: 4.6,
      },
      selectedTierIndex: 1,
    },
    {
      id: '0FmYHvnoQfWWC4w8CsC3',
      name: 'Bottle of cologne',
      price: {
        currency: 'EGP',
        discountTiers: [
          {
            minQty: 250,
            percent: 5,
          },
          {
            minQty: 500,
            percent: 10,
          },
          {
            minQty: 1250,
            percent: 15,
          },
        ],
        unit: 7.36,
      },
      imageUrl: [
        'https://plus.unsplash.com/premium_photo-1679064287763-0d05bc80f1a3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      ],
      supplier: {
        id: 'supp-50010',
        name: 'Supplier 11',
        rating: 3.6,
      },
      selectedTierIndex: 2,
    },
  ];

  constructor(
    private cartService: CartService,
    private confirmationService: ConfirmationService
  ) {
    effect(() => {
      let storeProduct = this._productsStore.products();
      if (storeProduct) {
        this.products.set(storeProduct);
      }
      console.log(this.products());
    });
  }

  // shipping = 150;

  // Shipping options data
  shippingOptions = [
    {
      id: 'ShipFast',
      name: 'ShipFast Couriers',
      price: 50,
      rating: 4.0,
      time: '1–2 days',
      badge: 'Fastest',
    },
    {
      id: 'EcoShip',
      name: 'EcoShip Logistics',
      price: 55,
      rating: 4.5,
      time: '3–5 days',
      badge: 'Cheapest',
    },
    {
      id: 'SwiftPost',
      name: 'SwiftPost',
      price: 60,
      rating: 3.0,
      time: '2–4 days',
      badge: '',
    },
  ];

  selectedShipping = this.shippingOptions[1];
  ngOnInit(): void {
    // Push initial data to service
    this.cartService.setCartItems(this.cartItems);
    this.cartService.setShippingPrice(this.selectedShipping.price);
  }

  increaseQuantity(item: any): void {
    item.quantity++;
  }

  decreaseQuantity(item: any): void {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }

  removeFromCart(itemId: string, itemName: string): void {
    // // this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
    // const element = document.getElementById(`cart-item-${itemId}`);
    // if (element) {
    //   element.classList.add('removing'); // add fade-out class
    //   setTimeout(() => {
    //     this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
    //     this.cartService.setCartItems(this.cartItems);
    //   }, 300);
    // } else {
    //   // In case no animation, still remove & update
    //   this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
    //   this.cartService.setCartItems(this.cartItems); // ✅ update service
    // }
    this.confirmationService.confirm({
      message: `Are you sure you want to remove "${itemName}" from your cart?`,
      header: 'Confirm Removal',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      rejectButtonStyleClass: 'p-button-secondary p-button-outlined',
      accept: () => {
        const element = document.getElementById(`cart-item-${itemId}`);
        if (element) {
          element.classList.add('removing');
          setTimeout(() => {
            this.cartItems = this.cartItems.filter(
              (item) => item.id !== itemId
            );
            this.cartService.setCartItems(this.cartItems);
          }, 300);
        } else {
          this.cartItems = this.cartItems.filter((item) => item.id !== itemId);
          this.cartService.setCartItems(this.cartItems);
        }
      },
      reject: () => {
        // do nothing if user cancels
      },
    });
  }

  get shippingCost(): number {
    return this.cartItems.length > 0 ? this.selectedShipping.price : 0;
  }

  getSubtotal(): number {
    return this.cartItems.reduce((sum, item) => {
      const selectedTier = item.price.discountTiers[item.selectedTierIndex];
      const unitPrice = item.price.unit;
      const discountedUnitPrice =
        unitPrice - (unitPrice * selectedTier.percent) / 100;

      return sum + selectedTier.minQty * discountedUnitPrice;
    }, 0);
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
    this.cartService.setShippingPrice(option.price);
  }

  updateQuantity(product: any, newQuantity: number) {
    product.quantity = newQuantity;
    this.cartService.setCartItems(this.cartItems); // updates observable
  }

  updateShipping(price: number) {
    this.cartService.setShippingPrice(price);
  }

  // for product prices
  getItemPrice(item: any): number {
    const selectedTier = item.price.discountTiers[item.selectedTierIndex];
    const unitPrice = item.price.unit;

    // Apply discount on the unit price
    const discountedUnitPrice =
      unitPrice - (unitPrice * selectedTier.percent) / 100;

    // Total price = discounted unit price * chosen minQty
    return selectedTier.minQty * discountedUnitPrice;
  }

  onTierChange(item: any, tierIndex: number): void {
    item.selectedTierIndex = tierIndex;
    this.cartService.setCartItems(this.cartItems); // ✅ update service so total refreshes
  }
}
