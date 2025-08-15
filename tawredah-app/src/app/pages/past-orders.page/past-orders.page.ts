import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';

interface Order {
  id: string;
  date: Date;
  status: 'Delivered' | 'Cancelled' | 'Pending';
  itemsCount: number;
  total: number;
}
@Component({
  selector: 'app-past-orders.page',
  imports: [CommonModule, NavbarGeneralComponent],
  templateUrl: './past-orders.page.html',
  styleUrl: './past-orders.page.scss',
})
export class PastOrdersPage implements OnInit {
  orders: Order[] = [];

  ngOnInit() {
    // Mock data - Replace with API call later
    this.orders = [
      {
        id: 'A123',
        date: new Date('2025-07-10'),
        status: 'Delivered',
        itemsCount: 3,
        total: 120,
      },
      {
        id: 'B456',
        date: new Date('2025-06-21'),
        status: 'Cancelled',
        itemsCount: 1,
        total: 40,
      },
      {
        id: 'C789',
        date: new Date('2025-05-15'),
        status: 'Pending',
        itemsCount: 5,
        total: 200,
      },
    ];
  }
}
