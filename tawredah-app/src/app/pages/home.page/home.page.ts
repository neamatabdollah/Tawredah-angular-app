import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { GalleriaModule } from 'primeng/galleria';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { FooterComponent } from "../../shared/components/footer-component/footer-component";
import { BaseIcon } from "primeng/icons/baseicon";
import { NavbarGeneralComponent } from "../../shared/components/navbar-general-component/navbar-general-component";
@Component({
  selector: 'app-home.page',
  imports: [CarouselModule, GalleriaModule, NavbarGeneralComponent, ProductCardComponent, FooterComponent, BaseIcon, NavbarGeneralComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css'
})
export class HomePage {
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
