import { Component, effect, inject } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { GalleriaModule } from 'primeng/galleria';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { IProduct } from '../../core/models/product';
import { ProductsService } from '../../core/services/products.service';
import { ProductsStore } from '../../core/store/products.store';

@Component({
  selector: 'app-home.page',
  imports: [CarouselModule, GalleriaModule, ProductCardComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css'
})
export class HomePage {
  private _productsStore = inject(ProductsStore)
  products!: IProduct[] | null
  images = [
    { itemImageSrc: 'landing/herof.jpg', alt: 'Hero Image' },
    { itemImageSrc: 'landing/herofo.jpg', alt: 'Second Image' },
    { itemImageSrc: 'landing/heroth.jpg', alt: 'Third Image' },
    { itemImageSrc: 'landing/herof.jpg', alt: 'Hero Image' },
    { itemImageSrc: 'landing/herofo.jpg', alt: 'Second Image' },
    { itemImageSrc: 'landing/hero.jpg', alt: 'Third Image' },
    { itemImageSrc: 'landing/hero.jpg', alt: 'Third Image' }
  ];
  responsiveOptions: any[] = [];
  // constructor() {
  //   effect(() => {
  //     this.products = this._productsStore.products();
  //     if (this.products) {
  //       for (let i = 0; i < 8; i++) {
  //         this.images.push({ itemImageSrc: this.products[i].imageUrl, alt: 'card image' })
  //       }
  //     }
  //   })
  // }
  ngOnInit() {


    this.responsiveOptions = [
      {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
      },
      {
        breakpoint: '991px',
        numVisible: 2,
        numScroll: 1
      },
      {
        breakpoint: '767px',
        numVisible: 1,
        numScroll: 1
      }
    ];
  }
}
