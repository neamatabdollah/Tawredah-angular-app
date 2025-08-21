import { Component, OnInit } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { CardModule } from 'primeng/card';
import { TestimoinalsComponent } from './testimoinals-component/testimoinals-component';
import AOS from 'aos';
import { RouterModule } from '@angular/router';
import { LogosSliderComponentComponent } from '../logos-slider-component/logos-slider-component.component';

@Component({
  selector: 'app-landing-content-component',
  imports: [DividerModule, CardModule, TestimoinalsComponent, RouterModule, LogosSliderComponentComponent],
  templateUrl: './landing-content-component.html',
  styleUrl: './landing-content-component.scss',
})
export class LandingContentComponent {

}
