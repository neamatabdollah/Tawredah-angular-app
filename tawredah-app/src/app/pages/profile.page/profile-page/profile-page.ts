import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { AvatarModule } from 'primeng/avatar';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputTextModule } from 'primeng/inputtext';
import { NavbarGeneralComponent } from "../../../shared/components/navbar-general-component/navbar-general-component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile-page',
  imports: [
    CommonModule,
    ButtonModule,
    DividerModule,
    AvatarModule,
    TagModule,
    IconFieldModule,
    InputTextModule,
    NavbarGeneralComponent,
    FormsModule
],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css'
})
export class ProfilePage {
 user = {
    name: 'Mohamed Attia',
    email: 'Mohamedaatiya05@gmail.com',
    phone: '01000919982',
    avatar: '/favicon_io-icon/android-chrome-512x512.png'
  };

  business = {
    name: 'Tawredah',
    phone: '+201000919882'
  };

  paymentMethods = [
    { type: 'Visa', last4: '4312', expiry: '03/25' },
    { type: 'Mastercard', last4: '5712', expiry: '03/25' }
  ];

  addresses = [
    'Fayrouz componed , Smouha , Alexandria , Egypt',
    'King mariout , Brog el arab , Alexandria , Egypt'
  ];

  editingSection: string | null = null; 
  editPaymentIndex: number | null = null;
  editAddressIndex: number | null = null;
  editPayment = { type: '', last4: '', expiry: '' };
  editAddress = '';

    onEditPayment(index: number) {
    this.editingSection = 'payment';
    this.editPaymentIndex = index;
    this.editPayment = { ...this.paymentMethods[index] };
  }

    onEditAddress(index: number) {
    this.editingSection = 'address';
    this.editAddressIndex = index;
    this.editAddress = this.addresses[index];
  }

    updatePayment() {
    if (this.editPaymentIndex !== null) {
      this.paymentMethods[this.editPaymentIndex] = { ...this.editPayment };
    }
    this.cancelEdit();
  }


    updateAddress() {
    if (this.editAddressIndex !== null) {
      this.addresses[this.editAddressIndex] = this.editAddress;
    }
    this.cancelEdit();
  }

    cancelEdit() {
    this.editingSection = null;
    this.editPaymentIndex = null;
    this.editAddressIndex = null;
    this.editPayment = { type: '', last4: '', expiry: '' };
    this.editAddress = '';
  }
}
