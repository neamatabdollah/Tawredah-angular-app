import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WelcomeAuthComp } from "../../shared/components/welcome-auth-comp/welcome-auth-comp";

@Component({
  selector: 'app-auth.layout',
  standalone: true,
  imports: [RouterOutlet, WelcomeAuthComp],
  templateUrl: './auth.layout.html',
  styleUrl: './auth.layout.css'
})
export class AuthLayout {

}
