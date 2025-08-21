import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-recent-activity',
  standalone: true,
  imports: [CommonModule, TimelineModule, CardModule],
  templateUrl: './recent-activity.html',
  styleUrls: ['./recent-activity.css'],
})
export class RecentActivityComponent {
  recentActivity = [
    {
      status: 'order',
      description: 'Received order ORD-1006',
      date: '10 minutes ago',
      icon: 'pi pi-shopping-cart',
      color: 'primary', // اللون الأزرق
    },
    {
      status: 'payment',
      description: 'Received payment of $12,500',
      date: '2 hours ago',
      icon: 'pi pi-wallet',
      color: 'blue-500', // يمكن استخدام ألوان أخرى
    },
    {
      status: 'custom',
      description: 'New request CUST-2004',
      date: '5 hours ago',
      icon: 'pi pi-cog',
      color: 'indigo-500',
    },
    {
      status: 'shipment',
      description: 'Order ORD-1001 shipped',
      date: '1 day ago',
      icon: 'pi pi-truck',
      color: 'cyan-500',
    },
  ];
}
