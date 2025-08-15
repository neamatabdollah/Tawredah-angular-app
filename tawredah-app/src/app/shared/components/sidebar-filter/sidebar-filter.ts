import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { SliderModule } from 'primeng/slider';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar-filter',
  imports: [
    CommonModule,
    FormsModule,
    CheckboxModule,
    ButtonModule,
    SliderModule,
  ],
  templateUrl: './sidebar-filter.html',
  styleUrls: ['./sidebar-filter.css'],
})
export class SidebarFilterComponent {
  // Filter options data
  suppliers = [
    { value: 'GTS', label: 'Global Trade Solutions' },
    { value: 'EIC', label: 'Everest Imports Co.' },
    { value: 'PSI', label: 'PrimeSource Industries' },
    { value: 'EM', label: 'Ecol.ine Manufacturers' },
    { value: 'AWS', label: 'Altos Wholesale Supplies' },
    { value: 'NCL', label: 'NextGen Components Ltd.' },
  ];

  categories = [
    { value: 'COS', label: 'Cosmetics' },
    { value: 'PKG', label: 'Packing' },
    { value: 'FOOD', label: 'Food' },
  ];

  moqs = [
    { value: 'MOQ1', label: '100-500' },
    { value: 'MOQ2', label: '500 to 999' },
    { value: 'MOQ3', label: 'more than 1000' },
  ];

  // Price range slider
  priceRange: [number, number] = [200, 1000];
  minPrice = 0;
  maxPrice = 2000;

  // Selected values
  selectedSuppliers: string[] = [];
  selectedCategories: string[] = [];
  selectedMoqs: string[] = [];

  applyFilters() {
    console.log('Applied filters:', {
      suppliers: this.selectedSuppliers,
      categories: this.selectedCategories,
      moqs: this.selectedMoqs,
      priceRange: this.priceRange,
    });
  }

  resetFilters() {
    this.selectedSuppliers = [];
    this.selectedCategories = [];
    this.selectedMoqs = [];
    this.priceRange = [200, 1000];
  }
}
