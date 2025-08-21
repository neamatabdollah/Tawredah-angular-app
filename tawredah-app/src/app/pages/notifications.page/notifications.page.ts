import { Component } from '@angular/core';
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
  imports: [CommonModule],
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
      read: false,
    },
    {
      id: 3,
      title: 'Welcome!',
      message: 'Thanks for joining Tawredah!',
      time: '2 days ago',
      read: true,
    },
    {
      id: 4,
      title: 'Order Delivered',
      message: 'Your order #12345 has been delivered successfully.',
      time: '3 days ago',
      read: true,
    },
    {
      id: 5,
      title: 'Password Changed',
      message: 'Your account password was updated recently.',
      time: '5 days ago',
      read: true,
    },
    {
      id: 6,
      title: 'New Product Alert',
      message: 'Check out our latest arrivals in electronics.',
      time: '1 week ago',
      read: true,
    },
  ];

  toggleRead(notification: Notification) {
    notification.read = !notification.read;
  }
}
