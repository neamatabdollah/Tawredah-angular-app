import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SearchBar } from '../../shared/components/search-bar/search-bar';
import { ProductListComponent } from '../../shared/components/product-list/product-list';
import { SidebarFilterComponent } from '../../shared/components/sidebar-filter/sidebar-filter';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SearchBar,
    ProductListComponent,
    SidebarFilterComponent,
  ],
  templateUrl: './search-page.html',
  styleUrls: ['./search-page.css'],
})
export class SearchPageComponent {
  // filterOptions = [
  //   { label: 'All Categories', value: 'all' },
  //   { label: 'Electronics', value: 'electronics' },
  //   { label: 'Clothing', value: 'clothing' },
  //   { label: 'Home & Kitchen', value: 'home' },
  //   { label: 'Books', value: 'books' },
  // ];
  // selectedFilter: string = 'all';
}
