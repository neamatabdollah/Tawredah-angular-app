import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { doc, Firestore, getDoc } from '@angular/fire/firestore';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ProductsStore } from '../../../core/store/products.store';
import { LoginStore } from '../../../core/store/login.store';

@Component({
  selector: 'app-products-list.page',
  imports: [CommonModule, CardModule, TableModule, TagModule],
  templateUrl: './products-list.page.html',
  styleUrl: './products-list.page.css',
})
export class ProductsListPage {
  sidebarCollapsed = false;
  userName = 'Butterfly';
  darkMode = false;
  factoryId = 'XnDchqjKQjLZ1nNsThZl';

  private _loginStore = inject(LoginStore);
  private _productsStore = inject(ProductsStore);

  factoryProductIds: string[] = [];

  ngOnInit() {
    const factory = this._loginStore.loggedAccount();
    if (factory?.productsList?.length) {
      this._productsStore.loadByIds(factory.productsList.map((p) => p.id));
    }
  }
  get products() {
    return this._productsStore.products();
  }

  // recentOrders = [
  //   {
  //     id: '0001',
  //     name: 'Cosmetics bottle',
  //     description: 'Glass bottle for serums and oils',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 8.85,
  //     },
  //     imageUrl: [
  //       'https://plus.unsplash.com/premium_photo-1670514095985-fc253f2e86c6?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],
  //     specs: {
  //       dimensions: { width: 9, height: 17, length: 7 },
  //       material: 'Glass',
  //       weight: 0.68,
  //     },
  //     inventory: {
  //       stock: 15200,
  //     },
  //   },
  //   {
  //     id: '0002',
  //     name: 'Bottle of cologne',
  //     description: 'bottle of cologne perfume',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 8.85,
  //     },
  //     imageUrl: [
  //       'https://th.bing.com/th/id/R.8fa03ce77b60f016f8f9b423d7c9203f?rik=eTUKIexiJw8CvQ&riu=http%3a%2f%2fpayload87.cargocollective.com%2f1%2f8%2f278736%2f4044025%2fCologneBottle_web_905.png&ehk=gXqKrouRiWKr36pAkq846S5S%2by6Kr6rVPW66kSwBmwQ%3d&risl=&pid=ImgRaw&r=0',
  //     ],
  //     specs: {
  //       dimensions: { width: 9, height: 17, length: 7 },
  //       material: 'Glass',
  //       weight: 0.68,
  //     },
  //     inventory: {
  //       stock: 17500,
  //     },
  //   },

  //   {
  //     id: '0003',
  //     name: 'Cosmetics bottle',
  //     description: 'plastic spray bottle',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 18.51,
  //     },
  //     imageUrl: [
  //       'https://plus.unsplash.com/premium_photo-1661604366594-64781f82a4b6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],

  //     specs: {
  //       dimensions: { width: 8, height: 7, length: 15 },
  //       material: 'PET Plastic',
  //       weight: 0.67,
  //     },
  //     inventory: {
  //       stock: 13400,
  //     },
  //   },

  //   {
  //     id: '0004',
  //     name: 'Containers Product 11',
  //     description:
  //       'Containers product description for item 11 with subcategory Bottles.',
  //     category: {
  //       main: 'Container',
  //       sub: 'Jars',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 1000,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 2500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 9.22,
  //     },
  //     imageUrl: [
  //       'https://images.unsplash.com/photo-1636602032556-48bab7e0e895?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],

  //     specs: {
  //       dimensions: { width: 13, height: 13, length: 5 },
  //       material: 'Lavandula angustifolia',
  //       weight: 0.47,
  //     },
  //     inventory: {
  //       stock: 10900,
  //     },
  //   },
  //   {
  //     id: '0001',
  //     name: 'Cosmetics bottle',
  //     description: 'Glass bottle for serums and oils',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 8.85,
  //     },
  //     imageUrl: [
  //       'https://plus.unsplash.com/premium_photo-1670514095985-fc253f2e86c6?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],
  //     specs: {
  //       dimensions: { width: 9, height: 17, length: 7 },
  //       material: 'Glass',
  //       weight: 0.68,
  //     },
  //     inventory: {
  //       stock: 15200,
  //     },
  //   },
  //   {
  //     id: '0002',
  //     name: 'Bottle of cologne',
  //     description: 'bottle of cologne perfume',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 8.85,
  //     },
  //     imageUrl: [
  //       'https://th.bing.com/th/id/R.8fa03ce77b60f016f8f9b423d7c9203f?rik=eTUKIexiJw8CvQ&riu=http%3a%2f%2fpayload87.cargocollective.com%2f1%2f8%2f278736%2f4044025%2fCologneBottle_web_905.png&ehk=gXqKrouRiWKr36pAkq846S5S%2by6Kr6rVPW66kSwBmwQ%3d&risl=&pid=ImgRaw&r=0',
  //     ],
  //     specs: {
  //       dimensions: { width: 9, height: 17, length: 7 },
  //       material: 'Glass',
  //       weight: 0.68,
  //     },
  //     inventory: {
  //       stock: 17500,
  //     },
  //   },

  //   {
  //     id: '0003',
  //     name: 'Cosmetics bottle',
  //     description: 'plastic spray bottle',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 18.51,
  //     },
  //     imageUrl: [
  //       'https://plus.unsplash.com/premium_photo-1661604366594-64781f82a4b6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],

  //     specs: {
  //       dimensions: { width: 8, height: 7, length: 15 },
  //       material: 'PET Plastic',
  //       weight: 0.67,
  //     },
  //     inventory: {
  //       stock: 13400,
  //     },
  //   },

  //   {
  //     id: '0004',
  //     name: 'Containers Product 11',
  //     description:
  //       'Containers product description for item 11 with subcategory Bottles.',
  //     category: {
  //       main: 'Container',
  //       sub: 'Jars',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 1000,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 2500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 9.22,
  //     },
  //     imageUrl: [
  //       'https://images.unsplash.com/photo-1636602032556-48bab7e0e895?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],

  //     specs: {
  //       dimensions: { width: 13, height: 13, length: 5 },
  //       material: 'Lavandula angustifolia',
  //       weight: 0.47,
  //     },
  //     inventory: {
  //       stock: 10900,
  //     },
  //   },
  //   {
  //     id: '0001',
  //     name: 'Cosmetics bottle',
  //     description: 'Glass bottle for serums and oils',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 8.85,
  //     },
  //     imageUrl: [
  //       'https://plus.unsplash.com/premium_photo-1670514095985-fc253f2e86c6?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],
  //     specs: {
  //       dimensions: { width: 9, height: 17, length: 7 },
  //       material: 'Glass',
  //       weight: 0.68,
  //     },
  //     inventory: {
  //       stock: 15200,
  //     },
  //   },
  //   {
  //     id: '0002',
  //     name: 'Bottle of cologne',
  //     description: 'bottle of cologne perfume',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 8.85,
  //     },
  //     imageUrl: [
  //       'https://th.bing.com/th/id/R.8fa03ce77b60f016f8f9b423d7c9203f?rik=eTUKIexiJw8CvQ&riu=http%3a%2f%2fpayload87.cargocollective.com%2f1%2f8%2f278736%2f4044025%2fCologneBottle_web_905.png&ehk=gXqKrouRiWKr36pAkq846S5S%2by6Kr6rVPW66kSwBmwQ%3d&risl=&pid=ImgRaw&r=0',
  //     ],
  //     specs: {
  //       dimensions: { width: 9, height: 17, length: 7 },
  //       material: 'Glass',
  //       weight: 0.68,
  //     },
  //     inventory: {
  //       stock: 17500,
  //     },
  //   },

  //   {
  //     id: '0003',
  //     name: 'Cosmetics bottle',
  //     description: 'plastic spray bottle',
  //     category: {
  //       main: 'Container',
  //       sub: 'Bottles',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 200,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 18.51,
  //     },
  //     imageUrl: [
  //       'https://plus.unsplash.com/premium_photo-1661604366594-64781f82a4b6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],

  //     specs: {
  //       dimensions: { width: 8, height: 7, length: 15 },
  //       material: 'PET Plastic',
  //       weight: 0.67,
  //     },
  //     inventory: {
  //       stock: 13400,
  //     },
  //   },

  //   {
  //     id: '0004',
  //     name: 'Containers Product 11',
  //     description:
  //       'Containers product description for item 11 with subcategory Bottles.',
  //     category: {
  //       main: 'Container',
  //       sub: 'Jars',
  //       type: 'Finished Good',
  //     },
  //     price: {
  //       currency: 'EGP',
  //       discountTiers: [
  //         {
  //           minQty: 100,
  //           percent: 5,
  //         },
  //         {
  //           minQty: 1000,
  //           percent: 10,
  //         },
  //         {
  //           minQty: 2500,
  //           percent: 15,
  //         },
  //       ],
  //       unit: 9.22,
  //     },
  //     imageUrl: [
  //       'https://images.unsplash.com/photo-1636602032556-48bab7e0e895?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     ],

  //     specs: {
  //       dimensions: { width: 13, height: 13, length: 5 },
  //       material: 'Lavandula angustifolia',
  //       weight: 0.47,
  //     },
  //     inventory: {
  //       stock: 10900,
  //     },
  //   },
  // ];

  // order details
  steps = ['Review', 'Production', 'Shipping', 'Pending', 'Done'];
  selectedOrder: any = null;

  selectOrder(order: any) {
    if (this.selectedOrder && this.selectedOrder.id === order.id) {
      // Clicked the same row → close it
      this.selectedOrder = null;
    } else {
      // Clicked a different row → open it
      this.selectedOrder = order;
    }
  }

  getStepIndex(status: string): number {
    return this.steps.indexOf(status);
  }

  getSeverity(status: string) {
    switch (status) {
      case 'Done':
        return 'success';
      case 'Shipping':
        return 'info';
      case 'Production':
        return 'warning';
      case 'Pending':
        return 'secondary';
      case 'Review':
        return 'contrast';
      default:
        return 'contrast';
    }
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  // Close order details when clicking outside
  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;

    if (target.closest('.clickable-row') || target.closest('.order-details')) {
      return;
    }

    this.selectedOrder = null;
  }
}
