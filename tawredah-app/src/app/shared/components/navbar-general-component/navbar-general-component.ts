import { CommonModule } from '@angular/common';
import { Component, effect, HostListener, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoginStore } from '../../../core/store/login.store';
import { AuthService } from '../../../core/services/auth.service';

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
  private loginStore = inject(LoginStore);
  private router = inject(Router);
  private authService = inject(AuthService);
  isLoggedIn!: boolean;
  userName: string = '';
  allNavItems = [
    { name: 'Home', menuName: 'Home', link: '', icon: 'pi pi-home' },
    {
      name: 'Products',
      menuName: 'Products',
      link: '/products',
      icon: 'pi pi-shopping-bag',
    },
    {
      name: 'MarketPlace',
      menuName: 'MarketPlace',
      link: '/requested-products',
      icon: 'pi pi-box',

      //     { name: 'Home', menuName: 'Home', link: '/main', icon: 'pi pi-home' },
      //     {
      //       name: 'Search',
      //       menuName: 'Search',
      //       link: '/main/search',
      //       icon: 'pi pi-search',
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
    // =======
    //     {
    //       name: 'Wishlist',
    //       menuName: 'Wishlist',
    //       link: '/main/wishlist',
    //       icon: 'pi pi-heart',
    //     },
    //     {
    //       name: 'Cart',
    //       menuName: 'Cart',
    //       link: '/main/cart',
    //       icon: 'pi pi-shopping-cart',
    //     },
    //     {
    //       name: 'MarketPlace',
    //       menuName: 'MarketPlace',
    //       link: '/main/requested-products',
    //       icon: 'pi pi-box',
    //     },
    //     {
    //       name: 'Notifications',
    //       menuName: '',
    //       link: '/main/notifications',
    //       icon: 'pi pi-bell',
    //     },
    // { name: '', menuName: 'Settings', link: '/settings', icon: 'pi pi-cog' },
    { name: 'Login', menuName: 'Login', link: '/login', icon: 'pi pi-sign-in' },
    {
      name: 'Register',
      menuName: 'Register',
      link: '/register',
      icon: 'pi pi-user-plus',
    },
  ];

  constructor() {
    effect(() => {
      if (this.loginStore.email()) {
        this.isLoggedIn = this.loginStore.isLogin();
        this.userName = this.loginStore.loggedAccount()?.businessName ?? '';
      }
    });
  }

  onInit() {
    const token = localStorage.getItem('token');
    if (token) {
      if (token === 'true') {
        this.isLoggedIn = true;
      } else {
        this.isLoggedIn = false;
      }
    }
  }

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
          { name: 'Home', link: '', icon: 'pi pi-home' },
          { name: 'Products', link: '/products', icon: 'pi pi-shopping-bag' },
          {
            name: 'MarketPlace',
            link: '/requested-products',
            icon: 'pi pi-box',
          },
          { name: 'Profile', link: '/profile', icon: 'pi pi-user' },
          { name: 'Logout', link: '', icon: 'pi pi-sign-out' }, // هيشتغل onclick
        ];
      } else {
        return [
          { name: 'Home', link: '', icon: 'pi pi-home' },
          { name: 'Products', link: '/products', icon: 'pi pi-shopping-bag' },
          {
            name: 'MarketPlace',
            link: '/requested-products',
            icon: 'pi pi-box',
          },
          { name: 'Login', link: '/login', icon: 'pi pi-sign-in' },
          { name: 'Register', link: '/register', icon: 'pi pi-user-plus' },
        ];
      }
      //     if (this.isTabletOrMobile && this.isLoggedIn) {
      //       // Remove login & register, add profile
      //       return [
      //         ...this.mainNavItems,
      //         {
      //           name: 'Profile',
      //           menuName: 'Profile',
      //           link: '/main/profile',
      //           icon: 'pi pi-user',
      //         },
      //       ];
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
  isDropdownOpen = false;

  toggleDropdown(event: Event) {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout() {
    // AuthService logout logic
    this.loginStore.setLogOut();
    this.loginStore.setEmail("")
    this.authService.logout().then(() => {
      const currentUrl = this.router.url;
      localStorage.removeItem('token');
      window.location.reload();
    });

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
