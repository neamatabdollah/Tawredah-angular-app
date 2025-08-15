import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar-landing-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar-landing-component.html',
  styleUrl: './navbar-landing-component.scss',
})
export class NavbarLandingComponent {
  isDarkMode = false;
  isMobile = false;
  isTablet = false;
  menuOpen = false;

  allNavItems = [
    { name: 'Home', link: '/main', icon: 'pi pi-home' },
    { name: 'About', link: '/about', icon: 'pi pi-info-circle' },
    // { name: 'Products', link: '/products', icon: 'pi pi-box' },
    { name: 'Contact', link: '/contact', icon: 'pi pi-phone' },
    // { name: 'Login', link: '/login', icon: 'pi pi-user' },
    // { name: 'Register', link: '/register', icon: 'pi pi-user-plus' },
  ];

  get mainNavItems() {
    return this.allNavItems.filter(
      (item) => !['Login', 'Register'].includes(item.name)
    );
  }

  get isTabletOrMobile(): boolean {
    return this.isTablet || this.isMobile;
  }

  toggleTheme() {
    // this.isDarkMode = !this.isDarkMode;
    // const navbar = document.querySelector('.navbar');
    // if (navbar) {
    //   navbar.classList.toggle('dark', this.isDarkMode);
    // }

    const element = document.querySelector('html');
    if (element) {
      element.classList.toggle('my-add-dark');
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  @HostListener('window:resize')
  onResize() {
    const width = window.innerWidth;
    this.isMobile = width <= 412;
    this.isTablet = width > 412 && width <= 768;
    if (!this.isTabletOrMobile) {
      this.menuOpen = false;
    }
  }

  ngOnInit() {
    this.onResize();
  }

  // Close dropdown on outside click
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;

    if (this.menuOpen && this.isTabletOrMobile) {
      const menuElement = document.querySelector('.dropdown-menu');
      const toggleButton = document.querySelector('.menu-btn');

      if (
        menuElement &&
        !menuElement.contains(target) &&
        toggleButton &&
        !toggleButton.contains(target)
      ) {
        this.menuOpen = false;
      }
    }
  }
}
