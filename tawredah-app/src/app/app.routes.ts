import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth.layout/auth.layout';
import { LandingPage } from './pages/landing.page/landing.page';
import { formDeactivationGuard } from './core/guards/form-deactivation.guard';

export const routes: Routes = [
  // Landing page at the empty path
  {
    path: '',
    component: LandingPage,
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home.page/home.page').then((m) => m.HomePage),
  },
  {
    path: 'productDetails',
    loadComponent: () =>
      import(
        './pages/product-details.page/product-details-page/product-details-page'
      ).then((m) => m.ProductDetailsPage),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./pages/profile.page/profile-page/profile-page').then(
        (m) => m.ProfilePage
      ),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart.page/cart.page').then((m) => m.CartPage),
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('./pages/notifications.page/notifications.page').then(
        (m) => m.NotificationsPage
      ),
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
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./pages/wishlist.page/wishlist.page').then((m) => m.WishlistPage),
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout.page/checkout.page').then((m) => m.CheckoutPage),
  },
  {
    path: 'past-orders',
    loadComponent: () =>
      import('./pages/past-orders.page/past-orders.page').then(
        (m) => m.PastOrdersPage
      ),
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
    loadComponent: () =>
      import(
        './pages/requested-product-form.page/requested-product-form.page'
      ).then((m) => m.RequestedProductFormPage),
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
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found.page/not-found.page').then(
        (m) => m.NotFoundPage
      ),
  },
];
