import { Routes } from '@angular/router';
import { skipIntroGuard } from './core/skip-intro-guard';
import { Home } from './home/home';
import { SongMap } from './song-map/song-map';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'map', component: SongMap, canActivate: [skipIntroGuard] },
  // Percorsi sconosciuti: ritorno alla home
  { path: '**', redirectTo: '' },
];