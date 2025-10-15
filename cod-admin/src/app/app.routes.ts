import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboar } from './pages/dashboar/dashboar';
import { AuthGuard } from './guards/auth-guard';
import { Offers } from './offers/offers';
import { Reports } from './reports/reports';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboar, canActivate: [AuthGuard] },
  { path: 'offers', component: Offers },
  { path: 'reports', component: Reports },
  { path: '**', redirectTo: '/login' }
];

