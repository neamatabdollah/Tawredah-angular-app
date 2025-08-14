import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputGroup } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
@Component({
  selector: 'app-search-bar',
  imports: [
    FormsModule,
    InputGroup,
    InputGroupAddonModule,
    InputTextModule,
    ButtonModule,
    MenuModule,
  ],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      { label: 'Price: Low to High', value: 'low-high' },
      { label: 'Price: High to Low', value: 'high-low' },
      { label: 'Rating', value: 'rating' },
      { label: 'Newest', value: 'newest' },
    ];
  }
}
