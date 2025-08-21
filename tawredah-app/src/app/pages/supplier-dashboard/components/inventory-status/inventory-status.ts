import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-inventory-status',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    TagModule,
    ProgressBarModule,
  ],
  templateUrl: './inventory-status.html',
  styleUrls: ['./inventory-status.css'],
})
export class InventoryStatusComponent {
  inventoryStatus = [
    {
      product: 'Steel Sheets',
      stock: 1250,
      threshold: 500,
      status: 'In Stock',
    },
    {
      product: 'Aluminum Bars',
      stock: 780,
      threshold: 400,
      status: 'In Stock',
    },
    { product: 'PVC Pipes', stock: 320, threshold: 300, status: 'Low Stock' },
    { product: 'Wood Planks', stock: 150, threshold: 200, status: 'Reorder' },
  ];

  getSeverity(status: string) {
    switch (status) {
      case 'In Stock':
        return 'success';
      case 'Low Stock':
        return 'warning';
      case 'Reorder':
        return 'danger';
      default:
        return 'info';
    }
  }

  getInventoryPercentage(stock: number, threshold: number) {
    return (stock / threshold) * 100;
  }
}
