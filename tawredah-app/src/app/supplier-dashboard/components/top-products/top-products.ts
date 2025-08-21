import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-top-products',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule],
  templateUrl: './top-products.html',
  styleUrls: ['./top-products.css'],
})
export class TopProductsComponent {
  topProducts = [
    { name: 'Steel Sheets', percentage: 78, value: 42300 },
    { name: 'Aluminum Bars', percentage: 65, value: 35600 },
    { name: 'PVC Pipes', percentage: 48, value: 26100 },
    { name: 'Wood Planks', percentage: 35, value: 18900 },
    { name: 'Glass Panels', percentage: 25, value: 13700 },
  ];

  getProgressColor(percentage: number) {
    if (percentage > 75) return 'primary';
    if (percentage > 50) return 'info';
    if (percentage > 25) return 'warning';
    return 'danger';
  }
}
