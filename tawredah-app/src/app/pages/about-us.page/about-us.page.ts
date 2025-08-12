import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';
import { RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { NavbarLandingComponent } from '../../shared/components/navbar-landing-component/navbar-landing-component';

@Component({
  selector: 'app-about-us.page',
  imports: [CardModule, NavbarLandingComponent, RouterModule, CommonModule],
  templateUrl: './about-us.page.html',
  styleUrl: './about-us.page.scss',
})
export class AboutUsPage {
  // isDarkMode = false; // Can be synced from Navbar theme toggle
  stats = [
    { number: '5K+', label: 'Happy Clients' },
    { number: '10K+', label: 'Orders Delivered' },
    { number: '50+', label: 'Trusted Suppliers' },
    { number: '100%', label: 'Satisfaction' },
  ];

  team = [
    { icon: 'pi pi-user', name: 'Ahmed Gamal', role: 'CEO & Founder' },
    { icon: 'pi pi-user', name: 'Moustafa Khaled', role: 'Operations Manager' },
    {
      icon: 'pi pi-user',
      name: 'Neamat Abdollah',
      role: 'Front-End Developer',
    },
    { icon: 'pi pi-user', name: 'Dareen Dagher', role: 'Full-Stack Developer' },
    {
      icon: 'pi pi-user',
      name: 'Mohamed Abdelrahman',
      role: 'Back-end Developer',
    },
  ];
}
