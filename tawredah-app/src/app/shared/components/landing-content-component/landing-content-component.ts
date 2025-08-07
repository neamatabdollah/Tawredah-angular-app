import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { CardModule } from 'primeng/card';
import { TestimoinalsComponent } from "./testimoinals-component/testimoinals-component";
@Component({
  selector: 'app-landing-content-component',
  imports: [DividerModule, CardModule, TestimoinalsComponent],
  templateUrl: './landing-content-component.html',
  styleUrl: './landing-content-component.scss',
})
export class LandingContentComponent {

}
