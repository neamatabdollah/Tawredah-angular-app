import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-product-distribution-chart',
  standalone: true,
  imports: [CommonModule, ChartModule, CardModule],
  templateUrl: './product-distribution-chart.html',
  styleUrls: ['./product-distribution-chart.css'],
})
export class ProductDistributionChartComponent {
  productDistributionData = {
    labels: ['Steel', 'Aluminum', 'Plastic', 'Wood', 'Glass'],
    datasets: [
      {
        data: [300, 50, 100, 40, 120],
        backgroundColor: [
          '#42A5F5',
          '#66BB6A',
          '#FFA726',
          '#26C6DA',
          '#7E57C2',
        ],
        hoverBackgroundColor: [
          '#64B5F6',
          '#81C784',
          '#FFB74D',
          '#4DD0E1',
          '#9575CD',
        ],
      },
    ],
  };
}
