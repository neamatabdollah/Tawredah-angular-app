import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, AvatarModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
  styles: [
    `
      :host {
        display: block;
        position: fixed;
        top: 0;
        left: 0;
        height: 100vh;
        z-index: 1000;
      }
    `,
  ],
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() collapsedChange = new EventEmitter<boolean>();

  menuItems = [
    { label: 'Dashboard', icon: 'pi pi-home', route: '/supplier/dashboard' },
    { label: 'Products', icon: 'pi pi-box', route: '/supplier/products' },
    { label: 'Orders', icon: 'pi pi-shopping-cart', route: '/supplier/orders' },
    {
      label: 'Inventory',
      icon: 'pi pi-database',
      route: '/supplier/inventory',
    },
    { label: 'Reports', icon: 'pi pi-chart-bar', route: '/supplier/reports' },
    { label: 'Settings', icon: 'pi pi-cog', route: '/supplier/settings' },
  ];

  toggleCollapse() {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }
}
