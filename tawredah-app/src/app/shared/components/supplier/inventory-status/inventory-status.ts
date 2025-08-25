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
    {
      product: 'PVC Pipes',
      stock: 320,
      threshold: 300,
      status: 'Low Stock',
    },
    {
      product: 'Wood Planks',
      stock: 150,
      threshold: 200,
      status: 'Reorder',
    },
    {
      product: 'Copper Wires',
      stock: 450,
      threshold: 200,
      status: 'In Stock',
    },
    {
      product: 'Brass Rods',
      stock: 320,
      threshold: 150,
      status: 'In Stock',
    },
    {
      product: 'Glass Panels',
      stock: 420,
      threshold: 250,
      status: 'In Stock',
    },
    {
      product: 'Ceramic Tiles',
      stock: 280,
      threshold: 180,
      status: 'In Stock',
    },
    {
      product: 'Plastic Containers',
      stock: 650,
      threshold: 400,
      status: 'In Stock',
    },
    {
      product: 'Electrical Components',
      stock: 1200,
      threshold: 600,
      status: 'In Stock',
    },
    {
      product: 'Mechanical Parts',
      stock: 850,
      threshold: 400,
      status: 'In Stock',
    },
    {
      product: 'Hydraulic Fittings',
      stock: 320,
      threshold: 200,
      status: 'In Stock',
    },
    {
      product: 'Pneumatic Valves',
      stock: 180,
      threshold: 100,
      status: 'Low Stock',
    },
    {
      product: 'Bearings',
      stock: 950,
      threshold: 500,
      status: 'In Stock',
    },
    {
      product: 'Cardboard Boxes',
      stock: 2200,
      threshold: 1000,
      status: 'In Stock',
    },
    {
      product: 'Plastic Wraps',
      stock: 1500,
      threshold: 800,
      status: 'In Stock',
    },
    {
      product: 'Wooden Crates',
      stock: 420,
      threshold: 250,
      status: 'In Stock',
    },
    {
      product: 'Metal Containers',
      stock: 280,
      threshold: 150,
      status: 'Low Stock',
    },
    {
      product: 'Protective Foam',
      stock: 850,
      threshold: 400,
      status: 'In Stock',
    },
    {
      product: 'Hand Tools',
      stock: 320,
      threshold: 200,
      status: 'In Stock',
    },
    {
      product: 'Power Tools',
      stock: 180,
      threshold: 100,
      status: 'Low Stock',
    },
    {
      product: 'Measuring Instruments',
      stock: 95,
      threshold: 80,
      status: 'Reorder',
    },
    {
      product: 'Safety Equipment',
      stock: 420,
      threshold: 250,
      status: 'In Stock',
    },
    {
      product: 'Maintenance Kits',
      stock: 150,
      threshold: 100,
      status: 'Reorder',
    },
    {
      product: 'Stainless Steel Plates',
      stock: 890,
      threshold: 300,
      status: 'In Stock',
    },
    {
      product: 'Rubber Seals',
      stock: 210,
      threshold: 150,
      status: 'Low Stock',
    },
    {
      product: 'Adhesives',
      stock: 380,
      threshold: 250,
      status: 'In Stock',
    },
    {
      product: 'Lubricants',
      stock: 290,
      threshold: 200,
      status: 'In Stock',
    },
    {
      product: 'Cleaning Supplies',
      stock: 170,
      threshold: 120,
      status: 'Low Stock',
    },
    {
      product: 'Fasteners',
      stock: 1250,
      threshold: 600,
      status: 'In Stock',
    },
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

  getProgressBarClass(status: string) {
    switch (status) {
      case 'In Stock':
        return 'progressbar-success';
      case 'Low Stock':
        return 'progressbar-warning';
      case 'Reorder':
        return 'progressbar-danger';
      default:
        return '';
    }
  }
}
