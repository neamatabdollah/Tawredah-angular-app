import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DividerModule } from 'primeng/divider';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { KpiCardsComponent } from './components/kpi-cards/kpi-cards';
import { SalesChartComponent } from './components/sales-chart/sales-chart';
import { ProductDistributionChartComponent } from './components/product-distribution-chart/product-distribution-chart';
import { RevenueChartComponent } from './components/revenue-chart/revenue-chart';
import { TopProductsComponent } from './components/top-products/top-products';
import { BestSellingProductsComponent } from './components/best-selling-products/best-selling-products';
import { RecentOrdersComponent } from './components/recent-orders/recent-orders';
import { InventoryStatusComponent } from './components/inventory-status/inventory-status';
import { CustomizationRequestsComponent } from './components/customization-requests/customization-requests';
import { RecentActivityComponent } from './components/recent-activity/recent-activity';
import { SupplierNavbarComponent } from './components/supplier-navbar/supplier-navbar';
import { SupplierSidebarComponent } from './components/supplier-sidebar/supplier-sidebar';

@Component({
  selector: 'app-supplier-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DividerModule,
    BadgeModule,
    ButtonModule,
    KpiCardsComponent,
    SalesChartComponent,
    ProductDistributionChartComponent,
    RevenueChartComponent,
    TopProductsComponent,
    BestSellingProductsComponent,
    RecentOrdersComponent,
    InventoryStatusComponent,
    CustomizationRequestsComponent,
    RecentActivityComponent,
    SupplierNavbarComponent,
    SupplierSidebarComponent,
  ],
  templateUrl: './supplier-dashboard.html',
  styleUrls: ['./supplier-dashboard.css'],
})
export class SupplierDashboardComponent {
  sidebarCollapsed = false;
  mobileDrawerVisible = false;
  userName = 'ABC Manufacturing';
  darkMode = false;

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
