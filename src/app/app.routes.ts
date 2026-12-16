
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'invoices',
    loadComponent: () =>
      import('./features/invoices/invoices')
        .then(m => m.Invoices)
  },
  {
    path: 'upload',
    loadComponent: () =>
      import('./features/upload/upload')
        .then(m => m.Upload)
  },
  {
    path: 'review',
    loadComponent: () =>
      import('./features/review/review')
        .then(m => m.Review)
  }
];
