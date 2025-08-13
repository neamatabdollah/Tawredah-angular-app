import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleriaModule } from 'primeng/galleria';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
import { NavbarGeneralComponent } from "../../../shared/components/navbar-general-component/navbar-general-component";
import { DividerModule } from 'primeng/divider';
import { FooterComponent } from "../../../shared/components/footer-component/footer-component";

@Component({
  selector: 'app-product-details-page',
  imports: [
    CommonModule,
    GalleriaModule,
    ButtonModule,
    TagModule,
    CardModule,
    FormsModule,
    NavbarGeneralComponent,
    DividerModule,
    FooterComponent
],
  templateUrl: './product-details-page.html',
  styleUrl: './product-details-page.css'
})
export class ProductDetailsPage {
  images = [
    { itemImageSrc: 'landing/herof.jpg', thumbnailImageSrc: 'landing/herof.jpg' },
    { itemImageSrc: 'landing/herofo.jpg', thumbnailImageSrc: 'landing/herofo.jpg' },
    { itemImageSrc: 'landing/heroth.jpg', thumbnailImageSrc: 'landing/heroth.jpg' },
    { itemImageSrc: 'landing/herof.jpg', thumbnailImageSrc: 'landing/herof.jpg' },
    { itemImageSrc: 'landing/herofo.jpg', thumbnailImageSrc: 'landing/herofo.jpg' },
    { itemImageSrc: 'landing/hero.jpg', thumbnailImageSrc: 'landing/hero.jpg'},
    { itemImageSrc: 'landing/hero.jpg', thumbnailImageSrc: 'landing/hero.jpg' }
  ];

  colors = [{ label: 'Brown', value: 'brown' }];
  sizes = [{ label: 'Large', value: 'large' }];
  extras = [{ label: 'None', value: 'none' }];

  selectedColor = 'brown';
  selectedSize = 'large';
  selectedExtra = 'none';
}
