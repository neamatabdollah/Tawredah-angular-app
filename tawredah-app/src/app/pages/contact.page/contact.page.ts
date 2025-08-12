import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarLandingComponent } from '../../shared/components/navbar-landing-component/navbar-landing-component';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-contact.page',
  imports: [NavbarLandingComponent, FormsModule, ButtonModule],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.scss',
})
export class ContactPage {
  formData = {
    name: '',
    email: '',
    message: '',
  };

  submitForm() {
    console.log('Form submitted:', this.formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    this.formData = { name: '', email: '', message: '' };
  }
}
