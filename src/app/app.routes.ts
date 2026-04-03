import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'desktop/dashboard', pathMatch: 'full' },
  {
    path: 'desktop',
    loadComponent: () => import('./layouts/desktop-layout/desktop-layout').then(m => m.DesktopLayout),
    children: [
      { path: 'dashboard', loadComponent: () => import('./pages/desktop/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'training', loadComponent: () => import('./pages/desktop/training/training').then(m => m.Training) },
      { path: 'armory', loadComponent: () => import('./pages/desktop/armory/armory').then(m => m.Armory) },
      { path: 'log', loadComponent: () => import('./pages/desktop/log/log').then(m => m.Log) },
      { path: 'link', loadComponent: () => import('./pages/desktop/link/link').then(m => m.Link) },
    ]
  },
  {
    path: 'mobile',
    loadComponent: () => import('./layouts/mobile-layout/mobile-layout').then(m => m.MobileLayout),
    children: [
      { path: 'home', loadComponent: () => import('./pages/mobile/home/home').then(m => m.Home) },
      { path: 'map', loadComponent: () => import('./pages/mobile/map/map').then(m => m.Map) },
      { path: 'chat', loadComponent: () => import('./pages/mobile/chat/chat').then(m => m.Chat) },
      { path: 'store', loadComponent: () => import('./pages/mobile/store/store').then(m => m.Store) },
      { path: 'link', loadComponent: () => import('./pages/mobile/link/link').then(m => m.Link) },
    ]
  }
];
