import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-login">
      <div class="login-card">
        <h2>🙏 Admin Login</h2>
        <p>MadhavDevineCreation Dashboard</p>
        <form (ngSubmit)="login()" #f="ngForm">
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" required>
          </div>
          <p class="error" *ngIf="error">{{error}}</p>
          <button type="submit" class="btn-primary btn-full" [disabled]="!f.valid || loading">
            {{loading ? 'Logging in...' : 'Login'}}
          </button>
        </form>
      </div>
    </div>
  `
})
export class AdminLoginComponent {
  email = ''; password = ''; error = ''; loading = false;

  constructor(private api: ApiService, private router: Router) {}

  login() {
    this.loading = true; this.error = '';
    this.api.login(this.email, this.password).subscribe({
      next: (res) => { localStorage.setItem('admin_token', res.token); this.router.navigate(['/admin/dashboard']); },
      error: () => { this.error = 'Invalid credentials'; this.loading = false; }
    });
  }
}
