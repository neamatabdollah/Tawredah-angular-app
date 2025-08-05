import { Component } from '@angular/core';
import { NavbarLandingComponent } from '../../shared/components/navbar-landing-component/navbar-landing-component';
import { FooterComponent } from '../../shared/components/footer-component/footer-component';
import { LandingContentComponent } from '../../shared/components/landing-content-component/landing-content-component';

@Component({
  selector: 'app-landing.page',
  imports: [NavbarLandingComponent,FooterComponent, LandingContentComponent],
  templateUrl: './landing.page.html',
  styleUrl: './landing.page.css'
})
export class LandingPage {

}
