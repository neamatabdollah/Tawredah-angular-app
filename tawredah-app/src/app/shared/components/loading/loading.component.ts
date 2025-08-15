import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-loading',
  imports: [],
  templateUrl: './loading.component.html',
  styleUrl: './loading.component.css'
})
export class LoadingComponent implements OnInit {
  private router = inject(Router)
  private loadingService = inject(LoadingService)

  loading = signal(false);
  private loadingStartTime = 0;
  private minDuration = 1500;

  ngOnInit(): void {
    this.loadingService.loading$.subscribe(value => this.loading.set(value));

    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loadingStartTime = Date.now();
        this.loadingService.show();
      }
      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        const elapsed = Date.now() - this.loadingStartTime;
        const remaining = this.minDuration - elapsed;

        if (remaining > 0) {
          setTimeout(() => this.loadingService.hide(), remaining);
        } else {
          this.loadingService.hide();
        }
      }
    });
  }


}
