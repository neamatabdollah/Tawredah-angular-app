import { Component } from '@angular/core';
import { NavbarLandingComponent } from "../../shared/components/navbar-landing-component/navbar-landing-component";
import { FooterComponent } from "../../shared/components/footer-component/footer-component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-landing.layout',
  imports: [NavbarLandingComponent, FooterComponent, RouterOutlet],
  templateUrl: './landing.layout.component.html',
  styleUrl: './landing.layout.component.css'
})
export class LandingLayoutComponent {

}
