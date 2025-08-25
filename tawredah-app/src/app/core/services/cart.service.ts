import { Injectable } from '@angular/core';
import { IProduct } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class cartService {
  itemsFromCart: IProduct[] = [];
  shippingDetails!: any;
  paymentMethod!: any;
}  