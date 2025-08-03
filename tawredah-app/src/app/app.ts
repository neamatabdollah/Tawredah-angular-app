import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { ButtonModule } from 'primeng/button';
// import { FormsModule } from '@angular/forms';
// import { InputGroupModule } from 'primeng/inputgroup';
// import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
// import { InputTextModule } from 'primeng/inputtext';
// import { SelectModule } from 'primeng/select';
// import { InputNumberModule } from 'primeng/inputnumber';
// import { MenuModule } from 'primeng/menu';
// import { MenuItem } from 'primeng/api';
// import { SliderModule } from 'primeng/slider';
// import { SelectButtonModule } from 'primeng/selectbutton';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet, ButtonModule, FormsModule, InputGroupModule, InputGroupAddonModule, InputTextModule, SelectModule, FormsModule, SliderModule, SelectButtonModule, InputNumberModule, InputTextModule, ButtonModule, MenuModule],
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected title = 'tawredah-app';
  // items: MenuItem[] | undefined;

  // ngOnInit() {
  //   this.items = [{ label: 'Web Search' }, { label: 'AI Assistant' }, { label: 'History' }];
  // }

  // filter: number = 0;

  // filterValues: number[] = [100, 100, 0];

  // filterOptions: any = [
  //   { label: 'Contrast', value: 0 },
  //   { label: 'Brightness', value: 1 },
  //   { label: 'Sepia', value: 2 },
  // ];

  // get filterStyle() {
  //   return {
  //     filter: `contrast(${this.filterValues[0]}%) brightness(${this.filterValues[1]}%) sepia(${this.filterValues[2]}%)`,
  //   };
  // }
}
