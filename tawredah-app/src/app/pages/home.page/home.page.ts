import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { GalleriaModule } from 'primeng/galleria';
import { NavbarLandingComponent } from "../../shared/components/navbar-landing-component/navbar-landing-component";
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";

@Component({
  selector: 'app-home.page',
  imports: [CarouselModule, GalleriaModule, ProductCardComponent],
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
}
