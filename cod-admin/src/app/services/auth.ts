// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://betty-stag-api.xminds.com';
  private tokenKey = 'auth_token';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    const payload = {
      username,
      password,
      device_token: ['web_default_token']
    };
return this.http.post<any>(`${environment.baseUrl}/login`, payload).pipe(
  tap(response => {
    console.log('Login API Response:', response);

    const token = response?.access_token;

    if (token) {
      localStorage.setItem(this.tokenKey, token);
      console.log("Token stored:", localStorage.getItem(this.tokenKey));
    } else {
      console.error('Invalid login response:', response);
    }
  })
);

  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

isLoggedIn(): boolean {
  const token = this.getToken();
  console.log('[AuthService] isLoggedIn token =', token);
  return !!token;
}
}
