import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth.layout/auth.layout';
import { LandingPage } from './pages/landing.page/landing.page';

export const routes: Routes = [
    // Landing page at the empty path
    {
        path: '',
        component: LandingPage,
        pathMatch: 'full',
    },

    // Auth layout group
    {
        path: "",
        component: AuthLayout,
        children: [
            {
                path: 'login',
                loadComponent: () =>
                    import('./pages/login.page/login.page').then((m) => m.LoginPage),
            },
            {
                path: 'register',
                loadComponent: () =>
                    import('./pages/register.page/register.page').then((m) => m.RegisterPage),
            },
        ],
    },
];