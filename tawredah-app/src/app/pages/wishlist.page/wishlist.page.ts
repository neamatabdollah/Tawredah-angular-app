import { CommonModule } from '@angular/common';

import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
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

  private _productsStore = inject(ProductsStore);
  products = signal<IProduct[]>([]);
  wishlistItems: any[] = [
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
    {
      id: '6LgDcpDYK3y1qdXoVk94',
      name: 'Cosmetics dispenser',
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
        unit: 11.21,
      },
      imageUrl: [
        'https://plus.unsplash.com/premium_photo-1661595019887-54e67f27ede3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      ],
      supplier: {
        id: 'supp-5028',
        name: 'Middle East Glass Manufacturing Co. (MEG Sadat)',
        rating: 4.6,
      },
      selectedTierIndex: 0,
    },
  ];

  constructor() {
    effect(() => {
      let storeProduct = this._productsStore.products();
      if (storeProduct) {
        this.products.set(storeProduct);
      }
      console.log(this.products());
    });
  }

  ngOnInit(): void {}

  removeFromWishlist(itemId: number): void {
    const element = document.getElementById(`wishlist-item-${itemId}`);
    if (element) {
      element.classList.add('removing');
      setTimeout(() => {
        this.wishlistItems = this.wishlistItems.filter(item => item.id !== itemId);
      }, 300);
    }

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
}
