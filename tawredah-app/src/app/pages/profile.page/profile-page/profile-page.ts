import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { LoginStore } from '../../../core/store/login.store';
import { IUser } from '../../../core/models/user';
import { UsersService } from '../../../core/services/user.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, ToastModule],
  providers: [MessageService],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css'
})
export class ProfilePage {
  private loginStore = inject(LoginStore);
  profileForm!: FormGroup;
  isEditing = false;
  fb = inject(FormBuilder);
  loggedAccount = signal<IUser | null>(null);
  isLoading = true;
  userService = inject(UsersService);
  private _messageService = inject(MessageService)
  authService = inject(AuthService)



  constructor() {
    effect(() => {
      const account = this.loginStore.loggedAccount();
      this.loggedAccount.set(account);

      if (account && this.profileForm) {
        console.log("XXX");
        console.log(this.loggedAccount());
        console.log(this.loginStore.loggedAccount());
        this.populateForm(account);
      }
    })
  }

  ngOnInit() {
    this.initializeForm();

    console.log(this.loginStore.email());
    console.log(this.loginStore.loggedAccount());
    
  }

  initializeForm() {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      personalPhoneNumber: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      avatar: 'https://i.pravatar.cc/150?u=avatar2',
      businessName: ['', [Validators.required]],
      businessPhoneNumber: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      paymentMethods: this.fb.array([]),
      addresses: this.fb.array([])
    });
    this.profileForm.disable();
    this.isLoading = false;
  }

  populateForm(account: IUser) {
    this.profileForm.patchValue({
      firstName: account.firstName,
      lastName: account.lastName,
      email: account.email,
      personalPhoneNumber: account.personalPhoneNumber,
      avatar: 'https://i.pravatar.cc/150?u=avatar2',
      businessName: account.businessName,
      businessPhoneNumber: account.businessPhoneNumber,
    });

    this.paymentMethods.clear();
    account.paymentMethods?.forEach((pm) => {
      this.paymentMethods.push(this.createPaymentMethodGroup(pm));
    });


    this.addresses.clear();
    account.addresses?.forEach((addr) => {
      this.addresses.push(this.createAddressGroup(addr));
    })
  }

  get paymentMethods(): FormArray {
    return this.profileForm.get('paymentMethods') as FormArray;
  }

  get addresses(): FormArray {
    return this.profileForm.get('addresses') as FormArray;
  }

  createPaymentMethodGroup(pm?: any): FormGroup {
    return this.fb.group({
      id: [pm?.id || crypto.randomUUID()],
      cardNumber: [pm?.cardNumber || '', [Validators.required, Validators.pattern(/^(?:\d[ -]?){12,18}\d$/)]],
      securityCode: [pm?.securityCode || '', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
      expiryDate: [pm?.expiryDate || '', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]]
    });
  }

  createAddressGroup(addr?: any): FormGroup {
    return this.fb.group({
      id: [addr?.id || crypto.randomUUID()],
      government: [addr?.government || '', [Validators.required]],
      city: [addr?.city || '', [Validators.required]],
      street: [addr?.street || '', [Validators.required]],
      building: [addr?.building || '', [Validators.required]]
    })
  }

  addPaymentMethod() {
    if (this.paymentMethods.length < 3) {
      this.paymentMethods.push(this.createPaymentMethodGroup());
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
      this.addresses.push(this.createAddressGroup());
    }
  }

  removeAddress(index: number) {
    if (this.addresses.length > 1) {
      this.addresses.removeAt(index);
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (this.isEditing) {
      this.profileForm.enable();
    } else {
      this.profileForm.disable();
      if (this.loggedAccount()) {
        this.populateForm(this.loggedAccount()!);
      }
    }
  }

  saveChanges() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    const updatedData = this.profileForm.value;
    this.userService.update(this.loggedAccount()!.id, updatedData).then(() => {
      const newAccount = { ...this.loggedAccount()!, ...updatedData };
      this.loginStore.setLoggedAccount(newAccount);
      this.loggedAccount.set(newAccount);
      console.log('Updated profile:', newAccount);
      this.showContrast('Profile Updated', 'Your changes have been saved successfully.');
      this.toggleEdit();
    });
  }

  showContrast(summary: string, detail: string) {
    this._messageService.add({ severity: 'secondary', summary, detail });
  }

  changePassword(email: string) {
    this.authService.forgotPassword(email)
      .then(res => {
        this.showContrast('Info', 'If this email is correct, check your inbox!');
      }).catch(err => {
        this.showContrast('Error', 'Something went wrong!')
      });
  }
}
