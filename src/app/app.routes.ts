import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
   path: 'about', // <-- ESTA É A ROTA PARA A PÁGINA "SOBRE"
    loadComponent: () => import('./home/about.page').then( m => m.AboutPage)
  },
];

