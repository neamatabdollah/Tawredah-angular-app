import {
  Component,
  EventEmitter,
  Input,
  Output,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-supplier-navbar',
  standalone: true,
  imports: [
    CommonModule,
    AvatarModule,
    BadgeModule,
    ButtonModule,
    MenuModule,
    RouterModule,
  ],
  templateUrl: './supplier-navbar.html',
  styleUrls: ['./supplier-navbar.css'],
})
export class SupplierNavbarComponent {
  @Input() sidebarCollapsed: boolean = false;
  @Input() userName: string = 'Supplier';
  @Input() userEmail: string = 'supplier@company.com';
  @Input() darkMode: boolean = false;
  @Output() sidebarToggled = new EventEmitter<void>();
  @Output() darkModeToggled = new EventEmitter<void>();
  @Output() themeChanged = new EventEmitter<string>();

  companyName = 'ABC Manufacturing';
  isCompanyDropdownOpen = false;
  currentSubmenu: string | null = null;
  currentTheme = 'light';

  notifications = [
    {
      title: 'New Order',
      message: 'You have received a new order #12345',
      time: '2 hours ago',
      icon: 'pi-shopping-cart',
      severity: 'info',
    },
    {
      title: 'Inventory Alert',
      message: 'Product XYZ is running low on stock',
      time: '1 day ago',
      icon: 'pi-exclamation-triangle',
      severity: 'warning',
    },
  ];

  notificationItems: MenuItem[] = [
    {
      label: 'Notifications',
      items: [
        {
          template: 'notificationItem',
          data: this.notifications[0],
        },
        {
          template: 'notificationItem',
          data: this.notifications[1],
        },
        {
          separator: true,
        },
        {
          label: 'View All Notifications',
          icon: 'pi pi-list',
        },
      ],
    },
  ];

  constructor(private router: Router) {}

  get unreadNotifications(): number {
    return this.notifications.length;
  }

  getSubmenuTitle(): string {
    switch (this.currentSubmenu) {
      case 'appearance':
        return 'Appearance';
      case 'settings':
        return 'Settings';
      case 'help':
        return 'Help & Support';
      default:
        return '';
    }
  }

  toggleSidebar() {
    this.sidebarToggled.emit();
  }

  toggleDarkMode() {
    this.darkModeToggled.emit();
  }

  toggleCompanyDropdown(event: Event) {
    event.stopPropagation();
    this.isCompanyDropdownOpen = !this.isCompanyDropdownOpen;
    if (!this.isCompanyDropdownOpen) {
      this.currentSubmenu = null;
    }
  }

  openSubmenu(submenu: string) {
    event?.stopPropagation();
    this.currentSubmenu = submenu;
  }

  goBackToMainMenu() {
    this.currentSubmenu = null;
  }

  setTheme(theme: string) {
    this.currentTheme = theme;
    this.themeChanged.emit(theme);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
    this.isCompanyDropdownOpen = false;
    this.currentSubmenu = null;
  }

  logout() {
    // Add your logout logic here
    console.log('Logout clicked');
    this.isCompanyDropdownOpen = false;
    this.currentSubmenu = null;
  }

  // Close dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (this.isCompanyDropdownOpen) {
      this.isCompanyDropdownOpen = false;
      this.currentSubmenu = null;
    }
  }
}
