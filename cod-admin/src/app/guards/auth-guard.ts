// src/app/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    const loggedIn = this.auth.isLoggedIn();
    console.log('[AuthGuard] canActivate called, isLoggedIn =', loggedIn);
    if (loggedIn) return true;
    console.log('[AuthGuard] not logged in — redirecting to /login');
    this.router.navigate(['/login']);
    return false;
  }
}
