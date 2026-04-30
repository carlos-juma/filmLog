import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [authGuard],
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
  {
    path: 'movie-details-page',
    canActivate: [authGuard],
    loadComponent: () => import('./movie-details-page/movie-details-page.page').then( m => m.MovieDetailsPagePage)
  },

  {
  path: 'movie/:id',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./movie-details-page/movie-details-page.page').then(m => m.MovieDetailsPagePage),
},
  {
    path: 'watch-list-page',
    canActivate: [authGuard],
    loadComponent: () => import('./watch-list-page/watch-list-page.page').then( m => m.WatchListPagePage)
  },
  {
    path: 'watched-page',
    canActivate: [authGuard],
    loadComponent: () => import('./watched-page/watched-page.page').then( m => m.WatchedPagePage)
  }
];
