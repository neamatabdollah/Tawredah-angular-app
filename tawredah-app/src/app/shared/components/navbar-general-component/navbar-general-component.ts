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
    { name: 'Home', menuName: 'Home', link: '/main', icon: 'pi pi-home' },
    {
      name: 'Products',
      menuName: 'Products',
      link: '/search',
      icon: 'pi pi-shopping-bag',
    },
    {
      name: 'MarketPlace',
      menuName: 'MarketPlace',
      link: '/main/requested-products',
      icon: 'pi pi-box',
    },
    // {
    //   name: 'Services',
    //   menuName: 'Services',
    //   link: '/services',
    //   icon: 'pi pi-info-circle',
    // },

    // {
    //   name: '',
    //   menuName: '',
    //   link: '/main/wishlist',
    //   icon: 'pi pi-heart',
    // },
    // {
    //   name: '',
    //   menuName: '',
    //   link: '/main/cart',
    //   icon: 'pi pi-shopping-cart',
    // },
    // {
    //   name: '',
    //   menuName: '',
    //   link: '/main/notifications',
    //   icon: 'pi pi-bell',
    // },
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
    // if (this.isTabletOrMobile && this.isLoggedIn) {
    //   // Remove login & register, add profile
    //   return [
    //     ...this.mainNavItems,
    //     // {
    //     //   name: 'Profile',
    //     //   menuName: 'Profile',
    //     //   link: '/main/profile',
    //     //   icon: 'pi pi-user',
    //     // },
    //     // {
    //     //   name: 'Logout',
    //     //   menuName: 'Profile',
    //     //   link: '/main/profile',
    //     //   icon: 'pi pi-sign-out',
    //     // },
    //   ];
    // }
    // return this.allNavItems;

    if (this.isTabletOrMobile) {
      if (this.isLoggedIn) {
        return [
          { name: 'Home', link: '/main', icon: 'pi pi-home' },
          { name: 'Products', link: '/search', icon: 'pi pi-shopping-bag' },
          {
            name: 'MarketPlace',
            link: '/main/requested-products',
            icon: 'pi pi-box',
          },
          { name: 'Profile', link: '/profile', icon: 'pi pi-user' },
          { name: 'Logout', link: '', icon: 'pi pi-sign-out' }, // هيشتغل onclick
        ];
      } else {
        return [
          { name: 'Home', link: '/main', icon: 'pi pi-home' },
          { name: 'Products', link: '/search', icon: 'pi pi-shopping-bag' },
          {
            name: 'MarketPlace',
            link: '/main/requested-products',
            icon: 'pi pi-box',
          },
          { name: 'Login', link: '/login', icon: 'pi pi-sign-in' },
          { name: 'Register', link: '/register', icon: 'pi pi-user-plus' },
        ];
      }
    }
    return this.mainNavItems;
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
    const target = event.target as HTMLElement;

    // Always close dropdown on outside click
    this.isDropdownOpen = false;
    // Close mobile menu if open and click is outside it and outside the menu button
    if (this.menuOpen && this.isTabletOrMobile) {
      const menuElement = document.querySelector('.dropdown-menu'); // Mobile menu container
      const toggleButton = document.querySelector('.menu-btn'); // Mobile menu button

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
