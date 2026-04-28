import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: '',
    loadComponent: () => import('./login-page/login-page.page').then( m => m.LoginPagePage)
  },
  {
    path: 'sign-up-page',
    loadComponent: () => import('./sign-up-page/sign-up-page.page').then( m => m.SignUpPagePage)
  },
];
