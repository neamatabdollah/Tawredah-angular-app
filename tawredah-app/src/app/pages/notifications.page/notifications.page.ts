import { Component } from '@angular/core';
import { NavbarGeneralComponent } from '../../shared/components/navbar-general-component/navbar-general-component';
import { CommonModule } from '@angular/common';

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
@Component({
  selector: 'app-notifications.page',
  imports: [NavbarGeneralComponent, CommonModule],
  templateUrl: './notifications.page.html',
  styleUrl: './notifications.page.scss',
})
export class NotificationsPage {
  notifications: Notification[] = [
    {
      id: 1,
      title: 'Order Shipped',
      message: 'Your order #12345 has been shipped.',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      title: 'New Discount',
      message: 'Get 20% off your next purchase.',
      time: 'Yesterday',
      read: true,
    },
    {
      id: 3,
      title: 'Welcome!',
      message: 'Thanks for joining Tawredah!',
      time: '2 days ago',
      read: false,
    },
  ];

  toggleRead(notification: Notification) {
    notification.read = !notification.read;
  }
}
