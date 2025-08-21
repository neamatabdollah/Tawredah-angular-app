import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-best-selling-products',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule],
  templateUrl: './best-selling-products.html',
  styleUrls: ['./best-selling-products.css'],
})
export class BestSellingProductsComponent {
  bestSellingProducts = [
    { name: 'Steel Plates 5mm', sales: 142, percentage: 92 },
    { name: 'Aluminum Tubes', sales: 118, percentage: 85 },
    { name: 'PVC Pipes 2"', sales: 96, percentage: 73 },
    { name: 'Plywood Sheets', sales: 75, percentage: 61 },
    { name: 'Glass Sheets', sales: 52, percentage: 45 },
  ];

  getProgressColor(percentage: number) {
    if (percentage > 75) return 'primary';
    if (percentage > 50) return 'info';
    if (percentage > 25) return 'warning';
    return 'danger';
  }
}
