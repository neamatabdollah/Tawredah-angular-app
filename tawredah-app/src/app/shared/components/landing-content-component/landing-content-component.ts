import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { CardModule } from 'primeng/card';
@Component({
  selector: 'app-landing-content-component',
  imports: [DividerModule, CardModule],
  templateUrl: './landing-content-component.html',
  styleUrl: './landing-content-component.scss',
})
export class LandingContentComponent {}
