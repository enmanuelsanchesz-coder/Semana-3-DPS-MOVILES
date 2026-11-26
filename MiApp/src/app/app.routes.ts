import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', loadComponent: () => import('./pages/inicio/inicio.page').then((m) => m.InicioPage) },
  { path: 'lista', loadComponent: () => import('./pages/lista/lista.page').then((m) => m.ListaPage) },
  { path: 'galeria', loadComponent: () => import('./pages/galeria/galeria.page').then((m) => m.GaleriaPage) },
];
