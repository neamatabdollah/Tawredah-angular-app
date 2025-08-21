import { Component } from '@angular/core';
import { NavbarLandingComponent } from "../../shared/components/navbar-landing-component/navbar-landing-component";
import { FooterComponent } from "../../shared/components/footer-component/footer-component";
import { RouterOutlet } from '@angular/router';
import { NavbarGeneralComponent } from "../../shared/components/navbar-general-component/navbar-general-component";

@Component({
  selector: 'app-landing.layout',
  imports: [NavbarGeneralComponent, FooterComponent, RouterOutlet, NavbarGeneralComponent],
  templateUrl: './landing.layout.component.html',
  styleUrl: './landing.layout.component.css'
})
export class LandingLayoutComponent {

}
