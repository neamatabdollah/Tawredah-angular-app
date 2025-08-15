import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleriaModule } from 'primeng/galleria';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
import { DividerModule } from 'primeng/divider';
import { SelectModule } from 'primeng/select';
import { CurrencyPipe } from '@angular/common'
import { RatingModule } from 'primeng/rating';
import { CarouselModule } from 'primeng/carousel';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { FooterComponent } from '../../shared/components/footer-component/footer-component';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';

interface Review {
  img:any;
  name: string;
  rating: string;
  totalReviews: string;
  comment: string;
}
interface Product {
  name: string;
  description: string;
  upvotes: number;
  id: string;
  image: string;
}

@Component({
  selector: 'app-requested-product-details.page',
  imports: [CommonModule,
    GalleriaModule,
    ButtonModule,
    TagModule,
    CardModule,
    FormsModule,
    NavbarGeneralComponent,
    DividerModule,
    FooterComponent,
    SelectModule,
    CurrencyPipe,
    RatingModule,
    CarouselModule,
    ProductCardComponent,],
  templateUrl: './requested-product-details.page.html',
  styleUrl: './requested-product-details.page.css'
})
export class RequestedProductDetailsPage {

   images = [
    { itemImageSrc: 'landing/herof.jpg', thumbnailImageSrc: 'landing/herof.jpg' },
    { itemImageSrc: 'landing/herofo.jpg', thumbnailImageSrc: 'landing/herofo.jpg' },
    { itemImageSrc: 'landing/heroth.jpg', thumbnailImageSrc: 'landing/heroth.jpg' },
    { itemImageSrc: 'landing/herof.jpg', thumbnailImageSrc: 'landing/herof.jpg' },
    { itemImageSrc: 'landing/herofo.jpg', thumbnailImageSrc: 'landing/herofo.jpg' },
    { itemImageSrc: 'landing/hero.jpg', thumbnailImageSrc: 'landing/hero.jpg'},
    { itemImageSrc: 'landing/hero.jpg', thumbnailImageSrc: 'landing/hero.jpg' }
  ];

  colors = [{ label: 'Brown', value: 'brown' },{label:'Red'}];
  sizes = [{ label: 'Large', value: 'large' } ,{label:'small'},{label:'medium'}];
  extras = [{ label: 'None', value: 'none' }];

  selectedColor = 'brown';
  selectedSize = 'large';
  selectedExtra = 'none';


quantityOptions = [
  { quantity: 30, unitPrice: 0.88, totalPrice: 26.40 },
  { quantity: 60, unitPrice: 0.67, totalPrice: 40.20 },
  { quantity: 90, unitPrice: 0.60, totalPrice: 54.00 },
  { quantity: 120, unitPrice: 0.57, totalPrice: 68.40 },
  { quantity: 240, unitPrice: 0.43, totalPrice: 103.20 }
];

selectedQuantity = this.quantityOptions[0];


reviews: Review[] = [
  {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Brian',
      name: 'Mohamed Attia, Supermarket Owner',
      rating: '5.0',
      totalReviews:'(1000+)',
      comment:
        "Tawredah’s variety and reliability have made a huge difference for my business. I can restock quickly and focus more on my customers.",
    },
     {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Avery',
      name: 'Neamat A., Grocery Store Owner',
      rating: '5.0',
      totalReviews:'(1000+)',
      comment:
        'Tawredah has completely changed how we stock our store. The prices are great, delivery is always on time, and the ordering process is super easy. Highly recommend it for any business owner.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Felix',
      name: 'Dareen D., Café Owner',
      rating: '4.8',      
      totalReviews:'(1000+)',
      comment:
        'Ordering through Tawredah is so convenient. I can find all my supplies in one place, and the delivery team is always professional and on time.',
    },
    {
      img: 'https://api.dicebear.com/9.x/open-peeps/svg?seed=Adrian',
      name: 'Moustafa Kh., Restaurant Manager',
      rating: '5.0',
      totalReviews:'(1000+)',
      comment:
        "We’ve been using Tawredah for months now. Prices are competitive, and the bulk deals help us cut costs without compromising quality.",
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Aneka',
      name: 'Ahmed G., Boutique Owner',
      rating: '4.9',
      totalReviews:'(1000+)',
      comment:
        'Even though my store is small, Tawredah treats me like a priority. The platform is easy to use and the support team is always responsive.',
    },
    
    {
      img: 'https://api.dicebear.com/9.x/big-smile/svg?seed=Felix',
      name: 'Nour E., Bakery Owner',
      rating: '4.7',
      totalReviews:'(1000+)',
      comment:
        "The freshness of the products is outstanding. I trust Tawredah to deliver exactly what I need for my daily baking schedule.",
    },
    
  ];

  showAll = false;

  get displayedReviews() {
    return this.showAll ? this.reviews : this.reviews.slice(0, 2);
  }

  toggleShowAll() {
    this.showAll = !this.showAll;
  }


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
  product: Product = {
    name: 'Product Name',
    description: 'This is a sample product description that provides details.',
    upvotes: 120,
    id: '12345',
    image: 'https://example.com/product-image.jpg',
  }
  upvoteClicked = false;
  upvoteProduct(product: Product) {
    if (this.upvoteClicked) {
      product.upvotes -= 1;
      this.upvoteClicked = false;
      return;
    }
    product.upvotes += 1;
    this.upvoteClicked = true;
  }

}
