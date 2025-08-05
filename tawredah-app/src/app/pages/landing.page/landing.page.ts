import { Component } from '@angular/core';
import { NavbarLandingComponent } from '../../shared/components/navbar-landing-component/navbar-landing-component';
import { FooterComponent } from '../../shared/components/footer-component/footer-component';

@Component({
  selector: 'app-landing.page',
  imports: [NavbarLandingComponent,FooterComponent],
  templateUrl: './landing.page.html',
  styleUrl: './landing.page.css'
})
export class LandingPage {

}
