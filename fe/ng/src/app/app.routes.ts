import { Routes } from '@angular/router';
import { skipIntroGuard } from './core/skip-intro-guard';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'map/viterbo',
    loadComponent: () => import('./song-map/song-map').then((m) => m.SongMap),
    canActivate: [skipIntroGuard],
    data: { level: 'city' },
  },
  {
    path: 'map',
    loadComponent: () => import('./song-map/song-map').then((m) => m.SongMap),
    canActivate: [skipIntroGuard],
  },
  {
    path: 'policy',
    loadComponent: () => import('./policy/policy').then((m) => m.Policy),
    canActivate: [skipIntroGuard],
  },
  // Percorsi sconosciuti: ritorno alla home
  { path: '**', redirectTo: '' },
];