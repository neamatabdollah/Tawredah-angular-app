import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray } from '@angular/forms';
import { FileUploadModule } from 'primeng/fileupload';
import { GalleriaModule } from 'primeng/galleria';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { SelectModule } from 'primeng/select';
import { RatingModule } from 'primeng/rating';
import { CarouselModule } from 'primeng/carousel';
import { TextareaModule } from 'primeng/textarea';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { InputText } from "primeng/inputtext";
import { IProduct } from '../../../core/models/product';
import { ActivatedRoute } from '@angular/router';
import { ProductsStore } from '../../../core/store/products.store';

interface Review {
  img: any;
  name: string;
  rating: string;
  totalReviews: string;
  comment: string;
}
interface PriceOption {
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

@Component({
  selector: 'app-product-details-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    FileUploadModule,
    GalleriaModule,
    ButtonModule,
    TagModule,
    CardModule,
    DividerModule,
    SelectModule,
    CurrencyPipe,
    RatingModule,
    CarouselModule,
    TextareaModule,
    ProductCardComponent,
    InputText,

  ],
  templateUrl: './product-details-page.html',
  styleUrl: './product-details-page.css',
})
export class ProductDetailsPage {
  private fb = inject(FormBuilder);
  productId: string | null = null;
  product = signal<IProduct | null>(null);
  form!: FormGroup;
  isEditing = false;
  private route=inject(ActivatedRoute);
  private productsStore=inject(ProductsStore);
  selectedTier: any = null;
selectedCurrency: string = 'USD';
currencyOptions = [
  { name: 'US Dollar', code: 'USD' },
  { name: 'Euro', code: 'EUR' },
  { name: 'British Pound', code: 'GBP' },
  { name: 'Egyptian Pound', code: 'EGP' }
];

// Price calculation methods
calculateDiscountedUnitPrice(tier: any): number {
  const basePrice = this.product()?.price?.unit || 0;
  const discountPercent = tier.percent || 0;
  return basePrice * (1 - discountPercent / 100);
}

calculateTotalPrice(tier: any): number {
  return this.calculateDiscountedUnitPrice(tier) * tier.minQty;
}

// Editing methods
updateDiscountTier(index: number, field: 'minQty' | 'percent', value: number) {
  const updatedTiers = [...(this.product()?.price?.discountTiers || [])];
  updatedTiers[index] = { ...updatedTiers[index], [field]: value };
  
  this.updateProductPrice('discountTiers', updatedTiers);
}

removeDiscountTier(index: number) {
  const updatedTiers = [...(this.product()?.price?.discountTiers || [])];
  updatedTiers.splice(index, 1);
  
  this.updateProductPrice('discountTiers', updatedTiers);
}

addDiscountTier() {
  const currentTiers = this.product()?.price?.discountTiers || [];
  const newTier = { 
    minQty: currentTiers.length > 0 ? currentTiers[currentTiers.length - 1].minQty + 100 : 100,
    percent: currentTiers.length > 0 ? currentTiers[currentTiers.length - 1].percent + 5 : 5
  };
  
  const updatedTiers = [...currentTiers, newTier];
  this.updateProductPrice('discountTiers', updatedTiers);
}

updateBasePrice(value: number) {
  this.updateProductPrice('unit', value);
}

updateCurrency() {
  this.updateProductPrice('currency', this.selectedCurrency);
}

private updateProductPrice(field: string, value: any) {
  const currentProduct = this.product();
  if (!currentProduct) return;

  const updatedPrice = {
    ...currentProduct.price,
    [field]: value
  };

  this.product.set({
    ...currentProduct,
    price: updatedPrice
  });
}


   constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const foundProduct =this.productsStore.products()?.find(p=> p.id ===id) ?? null;
      this.product.set(foundProduct)
    }
  }
  

  title = 'Glass set 12 pieces';
  description = `Elevate your table setting with this elegant 6-piece glass set, crafted from high-quality,
  lead-free glass. Each piece boasts a timeless silhouette that fits comfortably in your hand,
  making every sip a pleasure.`;

  images = [
    { itemImageSrc: 'landing/herof.jpg', thumbnailImageSrc: 'landing/herof.jpg' },
    { itemImageSrc: 'landing/herofo.jpg', thumbnailImageSrc: 'landing/herofo.jpg' },
    { itemImageSrc: 'landing/heroth.jpg', thumbnailImageSrc: 'landing/heroth.jpg' },
    { itemImageSrc: 'landing/herof.jpg', thumbnailImageSrc: 'landing/herof.jpg' },
    { itemImageSrc: 'landing/herofo.jpg', thumbnailImageSrc: 'landing/herofo.jpg' },
    { itemImageSrc: 'landing/hero.jpg', thumbnailImageSrc: 'landing/hero.jpg' },
    { itemImageSrc: 'landing/hero.jpg', thumbnailImageSrc: 'landing/hero.jpg' },
  ];

  // Price tiers (left as signals & not part of the form per your requirement)
  priceOptions = signal<PriceOption[]>([{ quantity: 30, unitPrice: 1.2, totalPrice: 36 }]);

  addPriceOption() {
    this.priceOptions.update((opts) => [...opts, { quantity: 1, unitPrice: 0, totalPrice: 0.00 }]);
  }

  updatePrice(i: number, field: 'quantity' | 'unitPrice', value: number) {
    this.priceOptions.update((opts) =>
      opts.map((opt, idx) =>
        idx === i
          ? {
            ...opt,
            [field]: value,
            totalPrice: field === 'quantity' ? value * opt.unitPrice : opt.quantity * value,
          }
          : opt
      )
    );
  }


  removeImage(index: number) {
    this.images.splice(index, 1);
    this.images = [...this.images]
  }

  onAddImages(event: any) {
    const files: File[] = event.files;
    for (let file of files) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.images.push({
          itemImageSrc: e.target.result,
          thumbnailImageSrc: e.target.result
        });
        this.images = [...this.images]
      }
      reader.readAsDataURL(file)
    }

  }
  removePriceOption(i: number) {
    this.priceOptions.update((opts) => opts.filter((_, idx) => idx !== i));
  }

  quantityOptions = [
    { quantity: 30, unitPrice: 0.88, totalPrice: 26.4 },
    { quantity: 60, unitPrice: 0.67, totalPrice: 40.2 },
    { quantity: 90, unitPrice: 0.6, totalPrice: 54.0 },
    { quantity: 120, unitPrice: 0.57, totalPrice: 68.4 },
    { quantity: 240, unitPrice: 0.43, totalPrice: 103.2 },
  ];

  colors = [{ label: 'Brown' }, { label: 'White' }];
  sizes = [{ label: 'Small (10cm*15cm*25cm)' }, { label: 'Medium (15cm*20cm*30cm)' } ,{label:'Large (20cm*25cm*40cm)'}];
  extra = [{ label: 'Gift Wrap' },{ label: 'Custom Print' }];

  selectedColor: any;
  selectedSize: any;
  selectedExtra: any;

  newColor = '';
  newSize = '';
  newExtra = '';


  addOption(type: 'colors' | 'sizes' | 'extra', value: string) {
    if (!value.trim()) return;
    this[type].push({ label: value });
    if (type === 'colors') this.newColor = '';
    if (type === 'sizes') this.newSize = '';
    if (type === 'extra') this.newExtra = '';
  }

  removeOption(type: 'colors' | 'sizes' | 'extras', index: number) {
    this[type].splice(index, 1);
  }
  specs = [
    { label: 'Category', value: 'Packaging' },
    { label: 'Material', value: 'Glass' },
    { label: 'Sub', value: 'Bottles' },
    { label: 'No. of Pieces', value: '12 Pieces' },
  ];

  dimensions = [
    { label: 'Length', value: '15 cm' },
    { label: 'Weight', value: '1 KG' },
    { label: 'Width', value: '10 cm' },
    { label: 'Height', value: '20 cm' },
  ];

  extras = [
    'Extra Information on product 1 Extra Information on product 1',
  ];

  selectedQuantity = this.priceOptions()[0];

  // Reviews
  showAll = false;
  get displayedReviews() {
    return this.showAll ? this.reviews : this.reviews.slice(0, 2);
  }
  toggleShowAll() {
    this.showAll = !this.showAll;
  }

  responsiveOptions: any[] = [];
  reviews: Review[] = [
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Brian',
      name: 'Mohamed Attia, Supermarket Owner',
      rating: '5.0',
      totalReviews: '(1000+)',
      comment:
        'Tawredah’s variety and reliability have made a huge difference for my business. I can restock quickly and focus more on my customers.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Avery',
      name: 'Neamat A., Grocery Store Owner',
      rating: '5.0',
      totalReviews: '(1000+)',
      comment:
        'Tawredah has completely changed how we stock our store. The prices are great, delivery is always on time, and the ordering process is super easy. Highly recommend it for any business owner.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Felix',
      name: 'Dareen D., Café Owner',
      rating: '4.8',
      totalReviews: '(1000+)',
      comment:
        'Ordering through Tawredah is so convenient. I can find all my supplies in one place, and the delivery team is always professional and on time.',
    },
    {
      img: 'https://api.dicebear.com/9.x/open-peeps/svg?seed=Adrian',
      name: 'Moustafa Kh., Restaurant Manager',
      rating: '5.0',
      totalReviews: '(1000+)',
      comment:
        'We’ve been using Tawredah for months now. Prices are competitive, and the bulk deals help us cut costs without compromising quality.',
    },
    {
      img: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Aneka',
      name: 'Ahmed G., Boutique Owner',
      rating: '4.9',
      totalReviews: '(1000+)',
      comment:
        'Even though my store is small, Tawredah treats me like a priority. The platform is easy to use and the support team is always responsive.',
    },
    {
      img: 'https://api.dicebear.com/9.x/big-smile/svg?seed=Felix',
      name: 'Nour E., Bakery Owner',
      rating: '4.7',
      totalReviews: '(1000+)',
      comment:
        'The freshness of the products is outstanding. I trust Tawredah to deliver exactly what I need for my daily baking schedule.',
    },
  ];

  ngOnInit() {
    const productData = this.product();
  if (productData?.price?.discountTiers?.length) {
    this.selectedTier = productData.price.discountTiers[0]; 
  }
    this.responsiveOptions = [
      { breakpoint: '1199px', numVisible: 3, numScroll: 1 },
      { breakpoint: '991px', numVisible: 2, numScroll: 1 },
      { breakpoint: '767px', numVisible: 1, numScroll: 1 },
    ];
  }

  // ---------- Reactive form helpers ----------
  private createFormFromState(): FormGroup {
    return this.fb.group({
      title: [this.title],
      description: [this.description],
      specs: this.fb.array(
        this.specs.map((s) => this.fb.group({ label: [s.label], value: [s.value] }))
      ),
      dimensions: this.fb.array(
        this.dimensions.map((d) => this.fb.group({ label: [d.label], value: [d.value] }))
      ),
      extras: this.fb.array(this.extras.map((e) => this.fb.control(e))),
    });
  }

  enableEdit() {
    this.form = this.createFormFromState();
    this.isEditing = true;
  }

  saveEdit() {
    if (!this.form) return;
    const v = this.form.value as {
      title: string;
      description: string;
      specs: { label: string; value: string }[];
      dimensions: { label: string; value: string }[];
      extras: string[];
    };

    this.title = v.title;
    this.description = v.description;
    this.specs = v.specs;
    this.dimensions = v.dimensions;
    this.extras = v.extras;

    this.isEditing = false;
  }

  cancelEdit() {
    this.isEditing = false; // discard form; view values remain unchanged
  }

  // getters for template
  get specsFormArray() {
    return this.form?.get('specs') as FormArray;
  }
  get dimensionsFormArray() {
    return this.form?.get('dimensions') as FormArray;
  }
  get extrasFormArray() {
    return this.form?.get('extras') as FormArray;
  }
}
