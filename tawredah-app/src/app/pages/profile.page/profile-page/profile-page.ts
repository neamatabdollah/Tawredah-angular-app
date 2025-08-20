import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css'
})
export class ProfilePage {
  profileForm!: FormGroup;
  isEditing = false;
  fb =inject(FormBuilder);
  ngOnInit() {
    this.profileForm = this.fb.group({
      firstName: ['Mohamed ', Validators.required],
      lastName:['Attia',[Validators.required]],
      email: ['Mohamedaatiya05@gmail.com', [Validators.required, Validators.email]],
      personalPhoneNumber: ['01000919882', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      avatar: ['https://i.pravatar.cc/150?u=avatar2'],
      businessName: ['Tawredah',[Validators.required]],
      businessPhoneNumber: ['01000919882', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      paymentMethods: this.fb.array([
        this.createPaymentMethod()
      ]),
      addresses: this.fb.array([
        this.createAddress()
      ])
    });

    this.profileForm.disable(); // disable form initially
  }

  // Getters
  get paymentMethods(): FormArray {
    return this.profileForm.get('paymentMethods') as FormArray;
  }

  get addresses(): FormArray {
    return this.profileForm.get('addresses') as FormArray;
  }

  createPaymentMethod(): FormGroup {
    return this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern(/^(?:\d[ -]?){12,18}\d$/)]],
      securityCode: ['', [Validators.required,Validators.pattern(/^\d{3,4}$/)]],
      expiryDate: ['', [Validators.required,Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]]
    });
  }

  createAddress(): FormGroup {
    return this.fb.group({
      government:['',[Validators.required ]],
      city:['',[Validators.required]],
      street:['',[Validators.required]],
      building:['',[Validators.required]]
    })
  }

  addPaymentMethod() {
    if (this.paymentMethods.length < 3) {
      this.paymentMethods.push(this.createPaymentMethod());
    }
  }

  removePaymentMethod(index: number) {
    if (this.paymentMethods.length > 1) {
      this.paymentMethods.removeAt(index);
    }
  }

  // Addresses
  addAddress() {
    if (this.addresses.length < 3) {
      this.addresses.push(this.createAddress());
    }
  }

  removeAddress(index: number) {
    if (this.addresses.length > 1) {
      this.addresses.removeAt(index);
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      this.profileForm.disable();
    } else {
      this.profileForm.enable();
    }
  }

  saveChanges() {
    if(this.profileForm.invalid){
      this.profileForm.markAllAsTouched();
      return;
    }
      console.log('Updated profile:', this.profileForm.value);
      this.toggleEdit();
 
  }
}
