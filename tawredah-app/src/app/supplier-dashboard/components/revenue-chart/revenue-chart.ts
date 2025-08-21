import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  imports: [CommonModule, ChartModule, CardModule],
  templateUrl: './revenue-chart.html',
  styleUrls: ['./revenue-chart.css'],
})
export class RevenueChartComponent {
  revenueStreamOptions = {
    plugins: { legend: { display: false } },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (value: any) => '$' + value.toLocaleString() },
      },
    },
  };

  revenueStreamData = {
    labels: ['Steel', 'Aluminum', 'Plastic', 'Wood', 'Glass'],
    datasets: [
      {
        data: [42300, 35600, 26100, 18900, 13700],
        backgroundColor: [
          'rgba(66, 165, 245, 0.8)',
          'rgba(102, 187, 106, 0.8)',
          'rgba(255, 167, 38, 0.8)',
          'rgba(38, 198, 218, 0.8)',
          'rgba(126, 87, 194, 0.8)',
        ],
        borderColor: [
          'rgba(66, 165, 245, 1)',
          'rgba(102, 187, 106, 1)',
          'rgba(255, 167, 38, 1)',
          'rgba(38, 198, 218, 1)',
          'rgba(126, 87, 194, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };
}
