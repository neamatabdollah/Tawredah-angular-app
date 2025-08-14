import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar-general-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar-general-component.html',
  styleUrl: './navbar-general-component.scss',
})
export class NavbarGeneralComponent {
  isDarkMode = false;
  isMobile = false;
  isTablet = false;
  menuOpen = false;

  allNavItems = [
    { name: '', menuName: 'Home', link: '/main', icon: 'pi pi-home' },
    { name: '', menuName: 'Search', link: '/main/search', icon: 'pi pi-search' },
    // {
    //   name: 'Services',
    //   menuName: 'Services',
    //   link: '/services',
    //   icon: 'pi pi-info-circle',
    // },
    { name: '', menuName: 'Wishlist', link: '/main/wishlist', icon: 'pi pi-heart' },
    { name: '', menuName: 'Cart', link: '/main/cart', icon: 'pi pi-shopping-cart' },
    {
      name: '',
      menuName: 'Notifications',
      link: '/main/notifications',
      icon: 'pi pi-bell',
    },
    // { name: '', menuName: 'Settings', link: '/settings', icon: 'pi pi-cog' },
    { name: 'Login', menuName: 'Login', link: '/login', icon: 'pi pi-sign-in' },
    {
      name: 'Register',
      menuName: 'Register',
      link: '/register',
      icon: 'pi pi-user-plus',
    },
  ];

  get mainNavItems() {
    return this.allNavItems.filter(
      (item) => !['Login', 'Register'].includes(item.name)
    );
  }

  get isTabletOrMobile(): boolean {
    return this.isTablet || this.isMobile;
  }

  get filteredMobileNavItems() {
    if (this.isTabletOrMobile && this.isLoggedIn) {
      // Remove login & register, add profile
      return [
        ...this.mainNavItems,
        {
          name: 'Profile',
          menuName: 'Profile',
          link: '/profile',
          icon: 'pi pi-user',
        },
      ];
    }
    return this.allNavItems;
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

  //Login and logout toggle
  isLoggedIn = true; // Set from AuthService
  userName = 'Neamat'; // Set from AuthService
  isDropdownOpen = false;

  toggleDropdown(event: Event) {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout() {
    // AuthService logout logic
    this.isLoggedIn = false;
    this.isDropdownOpen = false;
  }

  // Close dropdown on outside click
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    this.isDropdownOpen = false;
  }
}
