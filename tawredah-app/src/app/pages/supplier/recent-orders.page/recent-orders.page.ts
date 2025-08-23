import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { SupplierNavbarComponent } from '../../supplier-dashboard/components/supplier-navbar/supplier-navbar';
import { SupplierSidebarComponent } from '../../supplier-dashboard/components/supplier-sidebar/supplier-sidebar';

@Component({
  selector: 'app-recent-orders.page',
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    TagModule,
    SupplierNavbarComponent,
    SupplierSidebarComponent,
  ],
  templateUrl: './recent-orders.page.html',
  styleUrl: './recent-orders.page.css',
})
export class RecentOrdersPage {
  sidebarCollapsed = false;
  userName = 'ABC Manufacturing';
  darkMode = false;

  recentOrders = [
    {
      id: 'ORD-1001',
      customer: 'Modern Construction Co.',
      date: '2023-05-15',
      amount: 24500,
      status: 'Shipping',
    },
    {
      id: 'ORD-1002',
      customer: 'New Furniture Factory',
      date: '2023-05-14',
      amount: 18200,
      status: 'Review',
    },
    {
      id: 'ORD-1003',
      customer: 'Carpentry Workshop',
      date: '2023-05-13',
      amount: 8700,
      status: 'Pending',
    },
    {
      id: 'ORD-1004',
      customer: 'Decor Company',
      date: '2023-05-12',
      amount: 15300,
      status: 'Done',
    },
    {
      id: 'ORD-1005',
      customer: 'Door Factory',
      date: '2023-05-11',
      amount: 32000,
      status: 'Production',
    },
  ];

  // order details
  steps = ['Review', 'Production', 'Shipping', 'Pending', 'Done'];
  selectedOrder: any = null;

  selectOrder(order: any) {
    if (this.selectedOrder && this.selectedOrder.id === order.id) {
      // Clicked the same row → close it
      this.selectedOrder = null;
    } else {
      // Clicked a different row → open it
      this.selectedOrder = order;
    }
  }

  getStepIndex(status: string): number {
    return this.steps.indexOf(status);
  }

  getSeverity(status: string) {
    switch (status) {
      case 'Done':
        return 'success';
      case 'Shipping':
        return 'info';
      case 'Production':
        return 'warning';
      case 'Pending':
        return 'secondary';
      case 'Review':
        return 'contrast';
      default:
        return 'contrast';
    }
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  // Close order details when clicking outside
  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;

    if (target.closest('.clickable-row') || target.closest('.order-details')) {
      return;
    }

    this.selectedOrder = null;
  }
}
