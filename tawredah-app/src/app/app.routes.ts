import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth.layout/auth.layout';
import { LandingPage } from './pages/landing.page/landing.page';
import { formDeactivationGuard } from './core/guards/form-deactivation.guard';
import { HomeLayoutComponent } from './layout/home.layout/home.layout.component';
import { LandingLayoutComponent } from './layout/landing.layout/landing.layout.component';
import { roleActivatedGuard } from './core/guards/role-activated.guard';

export const routes: Routes = [

  // Landing Layout
  {
    path: '',
    component: LandingLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/landing.page/landing.page').then((m) => m.LandingPage),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/about-us.page/about-us.page').then((m) => m.AboutUsPage),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact.page/contact.page').then((m) => m.ContactPage),
      },
    ]
  },

  // Main Layout
  {
    path: 'main',
    component: HomeLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home.page/home.page').then((m) => m.HomePage),
      },
      {
        path: 'profile',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/profile.page/profile-page/profile-page').then(
            (m) => m.ProfilePage
          ),
      },
      {
        path:'productDetails',
        loadComponent:()=> import('./pages/product-details.page/product-details-page/product-details-page').then(m=>m.ProductDetailsPage)

      },
      {
        path: 'cart',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/cart.page/cart.page').then((m) => m.CartPage),
      },
      {
        path: 'notifications',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/notifications.page/notifications.page').then(
            (m) => m.NotificationsPage
          ),
      },
      {
        path: 'wishlist',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/wishlist.page/wishlist.page').then((m) => m.WishlistPage),
      },
      {
        path: 'checkout',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/checkout.page/checkout.page').then((m) => m.CheckoutPage),
      },
      {
        path: 'requested-products',
        loadComponent: () =>
          import('./pages/requested-product.page/requested-product.page').then(
            (m) => m.RequestedProductsPage
          ),
      },
      {
        path: 'requested-products-form',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/requested-product-form.page/requested-product-form.page').then(
            (m) => m.RequestedProductFormPage
          ),
      },
      {
        path: 'profile',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/profile.page/profile-page/profile-page').then(
            (m) => m.ProfilePage
          ),
      },
    ]
  },
    {
    path: 'requested-products-details',
    loadComponent: () =>
      import(
        './pages/requested-product-details.page/requested-product-details.page'
      ).then((m) => m.RequestedProductDetailsPage),
  },
  // Auth layout group

  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login.page/login.page').then((m) => m.LoginPage),
      },
      {
        path: 'register',
        canDeactivate: [formDeactivationGuard],
        loadComponent: () =>
          import('./pages/register.page/register.page').then(
            (m) => m.RegisterPage
          ),
      },
    ],
  },

  // Not Found Layout
  {
    path: 'not-authorized',
    loadComponent: () =>
      import('./pages/not-autherized.page/not-autherized.page.component').then(
        (m) => m.NotAutherizedPageComponent
      ),
  },
  // Not Found Layout
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found.page/not-found.page').then(
        (m) => m.NotFoundPage
      ),
  },
];
