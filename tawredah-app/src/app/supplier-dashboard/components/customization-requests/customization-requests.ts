import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-customization-requests',
  standalone: true,
  imports: [CommonModule, CardModule, TableModule, TagModule, ButtonModule],
  templateUrl: './customization-requests.html',
  styleUrls: ['./customization-requests.css'],
})
export class CustomizationRequestsComponent {
  customizationRequests = [
    {
      id: 'CUST-2001',
      product: 'Steel Plates',
      details: '5mm thickness, custom cuts',
      status: 'Under Review',
    },
    {
      id: 'CUST-2002',
      product: 'Plastic Pipes',
      details: 'Non-standard diameters',
      status: 'Approved',
    },
    {
      id: 'CUST-2003',
      product: 'Aluminum Bars',
      details: '3.5m lengths',
      status: 'Rejected',
    },
  ];

  getSeverity(status: string) {
    switch (status) {
      case 'Approved':
        return 'success';
      case 'Under Review':
        return 'warning';
      case 'Rejected':
        return 'danger';
      default:
        return 'info';
    }
  }
}
