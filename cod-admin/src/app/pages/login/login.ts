import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  loading = false;
  error: string | null = null;
  form: any;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      username: ['admin', Validators.required],
      password: ['password', Validators.required]
    });
  }

submit() {
  if (this.form.invalid) return;
  this.loading = true;
  this.error = null;
  const { username, password } = this.form.value;

  this.auth.login(username!, password!).subscribe({
    next: res => {
      this.loading = false;

      if (res?.access_token || this.auth.isLoggedIn()) {
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Invalid response from server';
      }
    },
    error: err => {
      this.loading = false;
      this.error = err?.error?.message || 'Login failed';
    }
  });
}

}
