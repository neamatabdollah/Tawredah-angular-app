import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import AOS from 'aos';
import { AuthService } from './core/services/auth.service';
import { ProductsService } from './core/services/products.service';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private auth = inject(AuthService);
  private products = inject(ProductsService);

  ngOnInit(): void {
    AOS.init({
      duration: 1000, // animation duration (in ms)
      once: true, // whether animation should happen only once
      easing: 'ease-in-out',
    });
  }
}
