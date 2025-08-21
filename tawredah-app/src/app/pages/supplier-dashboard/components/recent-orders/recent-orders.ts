import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-recent-orders',
  standalone: true,
  imports: [CommonModule, CardModule, TableModule, TagModule],
  templateUrl: './recent-orders.html',
  styleUrls: ['./recent-orders.css'],
})
export class RecentOrdersComponent {
  recentOrders = [
    {
      id: 'ORD-1001',
      customer: 'Modern Construction Co.',
      date: '2023-05-15',
      amount: 24500,
      status: 'Shipped',
    },
    {
      id: 'ORD-1002',
      customer: 'New Furniture Factory',
      date: '2023-05-14',
      amount: 18200,
      status: 'Processing',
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
      status: 'Completed',
    },
    {
      id: 'ORD-1005',
      customer: 'Door Factory',
      date: '2023-05-11',
      amount: 32000,
      status: 'Processing',
    },
  ];

  getSeverity(status: string) {
    switch (status) {
      case 'Completed':
      case 'Shipped':
        return 'success';
      case 'Processing':
        return 'warning';
      case 'Pending':
        return 'info';
      default:
        return 'info';
    }
  }
}
