import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth.layout/auth.layout';
import { LandingPage } from './pages/landing.page/landing.page';
import { formDeactivationGuard } from './core/guards/form-deactivation.guard';
import { HomeLayoutComponent } from './layout/home.layout/home.layout.component';
import { roleActivatedGuard } from './core/guards/role-activated.guard';
import { SupplierLayoutComponent } from './layout/supplier.layout/supplier.layout.component';

export const routes: Routes = [

  {
    path: 'supplier',
    component: SupplierLayoutComponent,
    children: [
      // {
      //   path: '',
      //   // component: Dats
      // },
      {
        path: 'pastorders',
        // canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/supplier/recent-orders.page/recent-orders.page').then(
            (m) => m.RecentOrdersPage
          ),
      },
    ]
  },

  // Main Layout
  {
    path: '',
    component: HomeLayoutComponent,
    children: [
      {
        path: '',
        component: LandingPage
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
        path: 'productDetails/:id',
        loadComponent: () => import('./pages/product-details.page/product-details-page/product-details-page').then(m => m.ProductDetailsPage)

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
        path: 'checkout',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/checkout.page/checkout.page').then(
            (m) => m.CheckoutPage
          ),
      },
      {
        path: 'pastorders',
        canActivate: [roleActivatedGuard],
        loadComponent: () =>
          import('./pages/past-orders.page/past-orders.page').then(
            (m) => m.PastOrdersPage
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/search-page/search-page').then(
            (m) => m.SearchPageComponent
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
            {
        path:'addProduct',
        loadComponent:()=> import('./pages/add-product/add-product').then(m=>m.AddProductComponent)
      },
      {
        path: 'requested-products-details/:id',
        loadComponent: () =>
          import(
            './pages/requested-product-details.page/requested-product-details.page'
          ).then((m) => m.RequestedProductDetailsPage),
      },
    ]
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
