import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/dashboard-page').then(
        (module) => module.DashboardPage,
      ),
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/transactions-page').then(
        (module) => module.TransactionsPage,
      ),
  },
  { path: '**', redirectTo: '' },
];
