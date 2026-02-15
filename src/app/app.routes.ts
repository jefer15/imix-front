import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/requests/requests.component').then(m => m.RequestsComponent) },
  { path: '**', redirectTo: '' }
];
