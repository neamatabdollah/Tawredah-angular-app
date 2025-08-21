import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface MenuItem {
  label: string;
  icon: string;
  routerLink: string;
}

@Component({
  selector: 'app-supplier-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule],
  templateUrl: './supplier-sidebar.html',
  styleUrls: ['./supplier-sidebar.css'],
})
export class SupplierSidebarComponent {
  @Input() collapsed: boolean = false;
  @Output() collapsedToggled = new EventEmitter<boolean>();

  activeRoute: string = '/dashboard';

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'pi-home', routerLink: '/dashboard' },
    { label: 'Products', icon: 'pi-box', routerLink: '/products' },
    { label: 'Orders', icon: 'pi-shopping-cart', routerLink: '/orders' },
    { label: 'Inventory', icon: 'pi-warehouse', routerLink: '/inventory' },
    { label: 'Customers', icon: 'pi-users', routerLink: '/customers' },
    { label: 'Reports', icon: 'pi-chart-bar', routerLink: '/reports' },
    { label: 'Messages', icon: 'pi-envelope', routerLink: '/messages' },
  ];

  toggleCollapse() {
    this.collapsed = !this.collapsed;
    this.collapsedToggled.emit(this.collapsed);
  }
}
