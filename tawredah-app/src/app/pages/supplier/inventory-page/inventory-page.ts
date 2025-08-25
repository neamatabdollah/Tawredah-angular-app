import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { SupplierNavbarComponent } from '../../../shared/components/supplier/supplier-navbar/supplier-navbar';
import { SupplierSidebarComponent } from '../../../shared/components/supplier/supplier-sidebar/supplier-sidebar';
import { InventoryStatusComponent } from '../../../shared/components/supplier/inventory-status/inventory-status';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    SupplierNavbarComponent,
    SupplierSidebarComponent,
    InventoryStatusComponent,
  ],
  templateUrl: './inventory-page.html',
  styleUrls: ['./inventory-page.css'],
})
export class InventoryPageComponent {
  sidebarCollapsed = false;
  mobileDrawerVisible = false;
  userName = 'ABC Manufacturing';
  darkMode = false;

  // إحصائيات
  totalProducts = 30;
  inStockCount = 20;
  lowStockCount = 6;
  outOfStockCount = 4;

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleMobileDrawer(newState: boolean) {
    this.mobileDrawerVisible = newState;

    if (newState) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}
